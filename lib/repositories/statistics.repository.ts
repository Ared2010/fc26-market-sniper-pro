import { prisma } from '@/lib/prisma';

export const statisticsRepository = {
  getForDate(userId: string | null, date: Date) {
    const day = new Date(date.toDateString());
    return prisma.statistic.findFirst({
      where: { userId: userId ?? undefined, date: day },
    });
  },

  upsertForDate(
    userId: string | null,
    date: Date,
    data: {
      opportunitiesFound: number;
      averageProfit?: number | null;
      averageRoi?: number | null;
      totalScans: number;
    }
  ) {
    const day = new Date(date.toDateString());
    return prisma.statistic.upsert({
      where: { userId_date: { userId: userId ?? '', date: day } },
      update: data,
      create: { userId, date: day, ...data },
    });
  },

  recordScan(data: {
    userId?: string | null;
    playerId?: string | null;
    opportunities: number;
    averageProfit?: number | null;
    averageRoi?: number | null;
    triggeredBy: string;
  }) {
    return prisma.marketScan.create({
      data: { ...data, finishedAt: new Date(), status: 'completed' },
    });
  },
};
