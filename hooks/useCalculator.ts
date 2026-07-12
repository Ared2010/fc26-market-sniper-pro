import { useMutation } from '@tanstack/react-query';
import { calculatorService } from '@/services/calculatorService';

export function useCalculator() {
  return useMutation({
    mutationFn: ({ buyPrice, sellPrice }: { buyPrice: number; sellPrice?: number }) =>
      calculatorService.calculate(buyPrice, sellPrice),
  });
}
