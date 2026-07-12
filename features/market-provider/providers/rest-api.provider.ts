import axios, { AxiosInstance } from 'axios';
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
import type { MarketProvider } from '../types';

/**
 * Implementazione di riferimento per collegare una sorgente dati reale
 * esposta come API REST (API ufficiale EA, provider autorizzato terzo,
 * oppure un backend personale che l'utente gestisce autonomamente).
 *
 * Questa classe NON contiene alcun dato: si limita a definire come
 * l'app dialogherebbe con un endpoint reale, una volta fornito
 * MARKET_PROVIDER_BASE_URL e MARKET_PROVIDER_API_KEY nel file .env.
 *
 * Per attivarla: impostare MARKET_PROVIDER="rest-api" e configurare le
 * variabili d'ambiente corrispondenti. Adattare gli endpoint sottostanti
 * alla documentazione del provider effettivamente scelto.
 */
export class RestApiMarketProvider implements MarketProvider {
  readonly name = 'rest-api';
  private readonly client: AxiosInstance;

  constructor(baseURL: string, apiKey?: string) {
    this.client = axios.create({
      baseURL,
      timeout: 10_000,
      headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : undefined,
    });
  }

  async searchPlayers(
    filters: PlayerSearchFilters,
    page = 1,
    pageSize = 25
  ): Promise<PaginatedResult<PlayerCard>> {
    const { data } = await this.client.get<PaginatedResult<PlayerCard>>('/players/search', {
      params: { ...filters, page, pageSize },
    });
    return data;
  }

  async getPlayerPrice(playerId: string): Promise<PlayerPriceSnapshot | null> {
    const { data } = await this.client.get<PlayerPriceSnapshot | null>(
      `/players/${playerId}/price`
    );
    return data;
  }

  async getPlayerHistory(
    playerId: string,
    range: HistoryRange
  ): Promise<PlayerPriceHistory> {
    const { data } = await this.client.get<PlayerPriceHistory>(
      `/players/${playerId}/history`,
      { params: { range } }
    );
    return data;
  }

  async getLatestDeals(
    filters?: PlayerSearchFilters,
    limit = 50
  ): Promise<MarketDeal[]> {
    const { data } = await this.client.get<MarketDeal[]>('/deals/latest', {
      params: { ...filters, limit },
    });
    return data;
  }

  async getWatchlistUpdates(playerIds: string[]): Promise<WatchlistUpdate[]> {
    const { data } = await this.client.post<WatchlistUpdate[]>('/watchlist/updates', {
      playerIds,
    });
    return data;
  }
}
