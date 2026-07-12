import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/authOptions';
import { statisticsService } from '@/lib/services/statistics.service';
import { apiSuccess } from '@/lib/api/response';

export const statisticsController = {
  async today() {
    const session = await getServerSession(authOptions);
    const stats = await statisticsService.getToday(session?.user?.id ?? null);
    // Se non esiste ancora nessuna statistica persistita, restituiamo uno
    // stato "vuoto" esplicito, mai numeri inventati.
    return apiSuccess(
      stats ?? {
        date: new Date().toISOString(),
        opportunitiesFound: 0,
        averageProfit: null,
        averageRoi: null,
        totalScans: 0,
      }
    );
  },
};
