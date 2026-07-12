import { apiClient } from './apiClient';
import type { ApiResponse } from '@/types/api';
import type { MarketDeal, PlayerSearchFilters } from '@/types/market';

export const sniperService = {
  async getTopDeals(filters?: PlayerSearchFilters, limit = 50): Promise<MarketDeal[]> {
    const { data } = await apiClient.get<ApiResponse<MarketDeal[]>>('/sniper', {
      params: { ...filters, limit },
    });
    if (!data.success) throw new Error(data.error.message);
    return data.data;
  },
};
