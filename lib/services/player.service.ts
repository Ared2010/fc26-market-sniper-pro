import { getMarketProvider } from '@/features/market-provider/registry';
import { enrichPriceSnapshot } from '@/features/price-analyzer/priceAnalyzer';
import type {
  HistoryRange,
  PaginatedResult,
  PlayerCard,
  PlayerPriceHistory,
  PlayerPriceSnapshot,
  PlayerSearchFilters,
} from '@/types/market';

/**
 * Service layer per il dominio "Giocatori".
 * Orchestra il MarketProvider (sorgente dati) con il PriceAnalyzer
 * (logica di raccomandazione). Nessuna business logic qui dipende
 * dall'implementazione concreta del provider.
 */
export const playerService = {
  async search(
    filters: PlayerSearchFilters,
    page = 1,
    pageSize = 25
  ): Promise<PaginatedResult<PlayerCard>> {
    const provider = getMarketProvider();
    return provider.searchPlayers(filters, page, pageSize);
  },

  async getPrice(playerId: string): Promise<PlayerPriceSnapshot | null> {
    const provider = getMarketProvider();
    const snapshot = await provider.getPlayerPrice(playerId);
    if (!snapshot) return null;

    // Se il provider non calcola già il segnale, lo arricchiamo qui
    // tramite il PriceAnalyzer, mantenendo la logica di analisi separata
    // dalla sorgente dati.
    if (snapshot.signal) return snapshot;
    return enrichPriceSnapshot(snapshot);
  },

  async getHistory(playerId: string, range: HistoryRange): Promise<PlayerPriceHistory> {
    const provider = getMarketProvider();
    return provider.getPlayerHistory(playerId, range);
  },
};
