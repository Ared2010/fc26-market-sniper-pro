import { apiClient } from './apiClient';
import type {
  ApiResponse,
} from '@/types/api';
import type {
  HistoryRange,
  PaginatedResult,
  PlayerCard,
  PlayerPriceHistory,
  PlayerPriceSnapshot,
  PlayerSearchFilters,
} from '@/types/market';

function unwrap<T>(response: ApiResponse<T>): T {
  if (!response.success) throw new Error(response.error.message);
  return response.data;
}

export const playerService = {
  async search(
    filters: PlayerSearchFilters,
    page = 1,
    pageSize = 25
  ): Promise<PaginatedResult<PlayerCard>> {
    const { data } = await apiClient.get<ApiResponse<PaginatedResult<PlayerCard>>>(
      '/players/search',
      { params: { ...filters, page, pageSize } }
    );
    return unwrap(data);
  },

  async getPrice(playerId: string): Promise<PlayerPriceSnapshot> {
    const { data } = await apiClient.get<ApiResponse<PlayerPriceSnapshot>>(
      `/players/${playerId}/price`
    );
    return unwrap(data);
  },

  async getHistory(playerId: string, range: HistoryRange): Promise<PlayerPriceHistory> {
    const { data } = await apiClient.get<ApiResponse<PlayerPriceHistory>>(
      `/players/${playerId}/history`,
      { params: { range } }
    );
    return unwrap(data);
  },
};
