import { NextRequest } from 'next/server';
import { calculatorService } from '@/lib/services/calculator.service';
import { calculatorInputSchema } from '@/lib/validators/calculator.validator';
import { apiError, apiSuccess } from '@/lib/api/response';

export const calculatorController = {
  async calculate(req: NextRequest) {
    const body = await req.json().catch(() => null);
    const parsed = calculatorInputSchema.safeParse(body);
    if (!parsed.success) {
      return apiError('VALIDATION_ERROR', 'Dati non validi', 422, parsed.error.flatten());
    }

    const result = calculatorService.calculate(parsed.data.buyPrice, parsed.data.sellPrice);
    return apiSuccess(result);
  },
};
