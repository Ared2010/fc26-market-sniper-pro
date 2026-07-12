import { NextRequest } from 'next/server';
import { playerService } from '@/lib/services/player.service';
import {
  paginationSchema,
  playerSearchFiltersSchema,
  historyRangeSchema,
} from '@/lib/validators/player.validator';
import { apiError, apiSuccess } from '@/lib/api/response';
import { MarketProviderNotConfiguredError } from '@/features/market-provider/types';

/**
 * Controller REST per il dominio Giocatori.
 * Si occupa solo di: parsing input (query string) -> validazione Zod ->
 * chiamata al service -> formattazione risposta. Nessuna logica di business.
 */
export const playerController = {
  async search(req: NextRequest) {
    const url = new URL(req.url);
    const rawFilters = Object.fromEntries(url.searchParams.entries());

    const filtersResult = playerSearchFiltersSchema.safeParse(rawFilters);
    const paginationResult = paginationSchema.safeParse(rawFilters);

    if (!filtersResult.success) {
      return apiError('VALIDATION_ERROR', 'Filtri di ricerca non validi', 422, filtersResult.error.flatten());
    }

    try {
      const result = await playerService.search(
        filtersResult.data,
        paginationResult.success ? paginationResult.data.page : 1,
        paginationResult.success ? paginationResult.data.pageSize : 25
      );
      return apiSuccess(result);
    } catch (err) {
      return handleProviderError(err);
    }
  },

  async price(playerId: string) {
    try {
      const price = await playerService.getPrice(playerId);
      if (!price) return apiError('NOT_FOUND', 'Prezzo non disponibile per questa carta', 404);
      return apiSuccess(price);
    } catch (err) {
      return handleProviderError(err);
    }
  },

  async history(playerId: string, req: NextRequest) {
    const url = new URL(req.url);
    const range = historyRangeSchema.safeParse(url.searchParams.get('range') ?? '7d');

    if (!range.success) {
      return apiError('VALIDATION_ERROR', 'Intervallo temporale non valido', 422);
    }

    try {
      const history = await playerService.getHistory(playerId, range.data);
      return apiSuccess(history);
    } catch (err) {
      return handleProviderError(err);
    }
  },
};

/** Traduce gli errori di dominio in risposte HTTP coerenti. */
function handleProviderError(err: unknown) {
  if (err instanceof MarketProviderNotConfiguredError) {
    return apiError('MARKET_PROVIDER_NOT_CONFIGURED', err.message, 503);
  }
  return apiError('INTERNAL_ERROR', 'Errore interno del server', 500);
}
