import { apiClient } from './apiClient';
import type { ApiResponse } from '@/types/api';
import type { DashboardStatistics } from '@/types/market';

export const statisticsService = {
  async getToday(): Promise<DashboardStatistics> {
    const { data } = await apiClient.get<ApiResponse<DashboardStatistics>>('/stats/today');
    if (!data.success) throw new Error(data.error.message);
    return data.data;
  },
};
