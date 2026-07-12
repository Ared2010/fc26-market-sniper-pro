import { prisma } from '@/lib/prisma';

export const watchlistRepository = {
  findByUser(userId: string) {
    return prisma.watchlist.findMany({
      where: { userId },
      include: { player: true },
      orderBy: { createdAt: 'desc' },
    });
  },

  findEntry(userId: string, playerId: string) {
    return prisma.watchlist.findUnique({
      where: { userId_playerId: { userId, playerId } },
    });
  },

  add(userId: string, playerId: string, targetPrice?: number, notifyOnDrop = true) {
    return prisma.watchlist.upsert({
      where: { userId_playerId: { userId, playerId } },
      update: { targetPrice, notifyOnDrop },
      create: { userId, playerId, targetPrice, notifyOnDrop },
    });
  },

  update(id: string, data: { targetPrice?: number; notifyOnDrop?: boolean }) {
    return prisma.watchlist.update({ where: { id }, data });
  },

  remove(id: string) {
    return prisma.watchlist.delete({ where: { id } });
  },
};
