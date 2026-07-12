import { z } from 'zod';

export const cardRaritySchema = z.enum([
  'COMMON',
  'RARE',
  'SPECIAL',
  'ICON',
  'HERO',
  'TOTS',
  'TOTY',
  'FUTURES_STAR',
  'OTHER',
]);

export const cardTypeSchema = z.enum(['GOLD', 'SILVER', 'BRONZE', 'SPECIAL_EDITION']);

export const platformSchema = z.enum(['ps', 'xbox', 'pc', 'common']);

/** Validazione dei filtri di ricerca giocatori (query string). */
export const playerSearchFiltersSchema = z.object({
  query: z.string().trim().min(1).max(60).optional(),
  overallMin: z.coerce.number().int().min(1).max(99).optional(),
  overallMax: z.coerce.number().int().min(1).max(99).optional(),
  rarity: z.array(cardRaritySchema).optional(),
  position: z.array(z.string()).optional(),
  league: z.array(z.string()).optional(),
  club: z.array(z.string()).optional(),
  nationality: z.array(z.string()).optional(),
  cardType: z.array(cardTypeSchema).optional(),
  priceMin: z.coerce.number().int().min(0).optional(),
  priceMax: z.coerce.number().int().min(0).optional(),
  minProfit: z.coerce.number().int().optional(),
  platform: platformSchema.optional(),
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(25),
});

export const historyRangeSchema = z.enum(['24h', '7d', '30d']);

export type PlayerSearchFiltersInput = z.infer<typeof playerSearchFiltersSchema>;
