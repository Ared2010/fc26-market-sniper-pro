import { NextRequest } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/authOptions';
import { watchlistService } from '@/lib/services/watchlist.service';
import { addWatchlistSchema, updateWatchlistSchema } from '@/lib/validators/watchlist.validator';
import { apiError, apiSuccess } from '@/lib/api/response';

export const watchlistController = {
  async list() {
    const session = await getServerSession(authOptions);
    if (!session?.user) return apiError('UNAUTHORIZED', 'Accesso non autorizzato', 401);

    const entries = await watchlistService.listForUser(session.user.id);
    return apiSuccess(entries);
  },

  async add(req: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session?.user) return apiError('UNAUTHORIZED', 'Accesso non autorizzato', 401);

    const body = await req.json().catch(() => null);
    const parsed = addWatchlistSchema.safeParse(body);
    if (!parsed.success) {
      return apiError('VALIDATION_ERROR', 'Dati non validi', 422, parsed.error.flatten());
    }

    const entry = await watchlistService.add(
      session.user.id,
      parsed.data.playerId,
      parsed.data.targetPrice,
      parsed.data.notifyOnDrop
    );
    return apiSuccess(entry, 201);
  },

  async update(req: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session?.user) return apiError('UNAUTHORIZED', 'Accesso non autorizzato', 401);

    const body = await req.json().catch(() => null);
    const parsed = updateWatchlistSchema.safeParse(body);
    if (!parsed.success) {
      return apiError('VALIDATION_ERROR', 'Dati non validi', 422, parsed.error.flatten());
    }

    const entry = await watchlistService.update(parsed.data.id, {
      targetPrice: parsed.data.targetPrice,
      notifyOnDrop: parsed.data.notifyOnDrop,
    });
    return apiSuccess(entry);
  },

  async remove(id: string) {
    const session = await getServerSession(authOptions);
    if (!session?.user) return apiError('UNAUTHORIZED', 'Accesso non autorizzato', 401);

    await watchlistService.remove(id);
    return apiSuccess({ id });
  },
};
