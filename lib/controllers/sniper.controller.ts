import { NextRequest } from 'next/server';
import { sniperService } from '@/lib/services/sniper.service';
import { playerSearchFiltersSchema } from '@/lib/validators/player.validator';
import { apiError, apiSuccess } from '@/lib/api/response';
import { MarketProviderNotConfiguredError } from '@/features/market-provider/types';

export const sniperController = {
  async list(req: NextRequest) {
    const url = new URL(req.url);
    const rawFilters = Object.fromEntries(url.searchParams.entries());
    const filtersResult = playerSearchFiltersSchema.safeParse(rawFilters);
    const limit = Number(url.searchParams.get('limit') ?? 50);

    if (!filtersResult.success) {
      return apiError('VALIDATION_ERROR', 'Filtri non validi', 422, filtersResult.error.flatten());
    }

    try {
      const deals = await sniperService.getTopDeals(filtersResult.data, limit);
      return apiSuccess(deals);
    } catch (err) {
      if (err instanceof MarketProviderNotConfiguredError) {
        return apiError('MARKET_PROVIDER_NOT_CONFIGURED', err.message, 503);
      }
      return apiError('INTERNAL_ERROR', 'Errore interno del server', 500);
    }
  },
};
