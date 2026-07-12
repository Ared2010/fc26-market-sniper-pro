import { apiClient } from './apiClient';
import type { ApiResponse } from '@/types/api';

export interface CalculatorResult {
  eaTax: number;
  netProfit: number;
  minSellPrice: number;
  roiPercent: number;
  marginPercent: number;
}

export const calculatorService = {
  async calculate(buyPrice: number, sellPrice?: number): Promise<CalculatorResult> {
    const { data } = await apiClient.post<ApiResponse<CalculatorResult>>('/calculator', {
      buyPrice,
      sellPrice,
    });
    if (!data.success) throw new Error(data.error.message);
    return data.data;
  },
};
