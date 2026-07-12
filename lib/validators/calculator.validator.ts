import { z } from 'zod';

export const calculatorInputSchema = z.object({
  buyPrice: z.number({ invalid_type_error: 'Inserisci un prezzo valido' }).positive(
    'Il prezzo di acquisto deve essere maggiore di zero'
  ),
  sellPrice: z.number().positive().optional(),
});

export type CalculatorInput = z.infer<typeof calculatorInputSchema>;
