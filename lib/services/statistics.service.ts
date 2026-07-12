import { statisticsRepository } from '@/lib/repositories/statistics.repository';
import type { DashboardStatistics } from '@/types/market';

/**
 * Service per le statistiche di dashboard: legge dati aggregati già
 * calcolati e persistiti (es. da un job di scansione periodica), senza
 * generare mai numeri fittizi lato applicazione.
 */
export const statisticsService = {
  async getToday(userId: string | null): Promise<DashboardStatistics | null> {
    const stat = await statisticsRepository.getForDate(userId, new Date());
    if (!stat) return null;

    return {
      date: stat.date.toISOString(),
      opportunitiesFound: stat.opportunitiesFound,
      averageProfit: stat.averageProfit ?? null,
      averageRoi: stat.averageRoi ?? null,
      totalScans: stat.totalScans,
    };
  },
};
