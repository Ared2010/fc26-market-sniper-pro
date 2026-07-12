import { getMarketProvider } from '@/features/market-provider/registry';
import { enrichPriceSnapshot } from '@/features/price-analyzer/priceAnalyzer';
import type { MarketDeal, PlayerSearchFilters } from '@/types/market';

/**
 * Service dedicato allo Sniper Mode: recupera le occasioni più recenti
 * e le ordina per profitto netto decrescente.
 */
export const sniperService = {
  async getTopDeals(filters?: PlayerSearchFilters, limit = 50): Promise<MarketDeal[]> {
    const provider = getMarketProvider();
    const deals = await provider.getLatestDeals(filters, limit);

    const enriched = deals.map((deal) => ({
      ...deal,
      price: deal.price.signal ? deal.price : enrichPriceSnapshot(deal.price),
    }));

    return enriched
      .filter((deal) => (deal.price.netProfit ?? 0) > 0)
      .sort((a, b) => (b.price.netProfit ?? 0) - (a.price.netProfit ?? 0));
  },
};
