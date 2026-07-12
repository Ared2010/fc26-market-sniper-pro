import type {
  MarketDeal,
  PaginatedResult,
  PlayerCard,
  PlayerPriceHistory,
  PlayerPriceSnapshot,
  PlayerSearchFilters,
  HistoryRange,
  WatchlistUpdate,
} from '@/types/market';
import { MarketProvider, MarketProviderNotConfiguredError } from '../types';

/**
 * Provider "nullo" di default.
 *
 * NON restituisce MAI dati inventati o simulati: ogni metodo solleva
 * esplicitamente un errore controllato, così la UI può mostrare uno stato
 * "sorgente dati non collegata" invece di dati falsi.
 *
 * Questo è il provider attivo finché MARKET_PROVIDER non punta a
 * un'implementazione reale (vedi registry.ts).
 */
export class NotConfiguredMarketProvider implements MarketProvider {
  readonly name = 'not-configured';

  async searchPlayers(
    _filters: PlayerSearchFilters,
    _page?: number,
    _pageSize?: number
  ): Promise<PaginatedResult<PlayerCard>> {
    throw new MarketProviderNotConfiguredError('searchPlayers');
  }

  async getPlayerPrice(_playerId: string): Promise<PlayerPriceSnapshot | null> {
    throw new MarketProviderNotConfiguredError('getPlayerPrice');
  }

  async getPlayerHistory(
    _playerId: string,
    _range: HistoryRange
  ): Promise<PlayerPriceHistory> {
    throw new MarketProviderNotConfiguredError('getPlayerHistory');
  }

  async getLatestDeals(
    _filters?: PlayerSearchFilters,
    _limit?: number
  ): Promise<MarketDeal[]> {
    throw new MarketProviderNotConfiguredError('getLatestDeals');
  }

  async getWatchlistUpdates(_playerIds: string[]): Promise<WatchlistUpdate[]> {
    throw new MarketProviderNotConfiguredError('getWatchlistUpdates');
  }
}
