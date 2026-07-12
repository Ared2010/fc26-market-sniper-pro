import { apiClient } from './apiClient';
import type { ApiResponse } from '@/types/api';
import type { WatchlistEntry } from '@/types/market';

export const watchlistService = {
  async list(): Promise<WatchlistEntry[]> {
    const { data } = await apiClient.get<ApiResponse<WatchlistEntry[]>>('/watchlist');
    if (!data.success) throw new Error(data.error.message);
    return data.data;
  },

  async add(playerId: string, targetPrice?: number, notifyOnDrop = true) {
    const { data } = await apiClient.post<ApiResponse<unknown>>('/watchlist', {
      playerId,
      targetPrice,
      notifyOnDrop,
    });
    if (!data.success) throw new Error(data.error.message);
    return data.data;
  },

  async update(id: string, targetPrice?: number, notifyOnDrop?: boolean) {
    const { data } = await apiClient.patch<ApiResponse<unknown>>('/watchlist', {
      id,
      targetPrice,
      notifyOnDrop,
    });
    if (!data.success) throw new Error(data.error.message);
    return data.data;
  },

  async remove(id: string) {
    const { data } = await apiClient.delete<ApiResponse<unknown>>(`/watchlist/${id}`);
    if (!data.success) throw new Error(data.error.message);
    return data.data;
  },
};
