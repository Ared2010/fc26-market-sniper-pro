import { z } from 'zod';

export const addWatchlistSchema = z.object({
  playerId: z.string().min(1, 'ID giocatore mancante'),
  targetPrice: z.number().int().positive().optional(),
  notifyOnDrop: z.boolean().default(true),
});

export const updateWatchlistSchema = z.object({
  id: z.string().min(1),
  targetPrice: z.number().int().positive().optional(),
  notifyOnDrop: z.boolean().optional(),
});

export type AddWatchlistInput = z.infer<typeof addWatchlistSchema>;
export type UpdateWatchlistInput = z.infer<typeof updateWatchlistSchema>;
