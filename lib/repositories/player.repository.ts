import { prisma } from '@/lib/prisma';
import type { CardRarity, CardType } from '@prisma/client';

/**
 * Repository layer: incapsula ogni accesso a Prisma/PostgreSQL relativo
 * ai giocatori e ai relativi prezzi/storico. I servizi non devono mai
 * chiamare `prisma` direttamente: passano sempre da qui.
 */
export const playerRepository = {
  findByExternalId(externalId: string) {
    return prisma.player.findUnique({ where: { externalId } });
  },

  findById(id: string) {
    return prisma.player.findUnique({ where: { id } });
  },

  async upsertFromProvider(data: {
    externalId: string;
    name: string;
    overall: number;
    position: string;
    club: string;
    league: string;
    nationality: string;
    cardType: CardType;
    rarity: CardRarity;
    imageUrl?: string | null;
  }) {
    return prisma.player.upsert({
      where: { externalId: data.externalId },
      update: data,
      create: data,
    });
  },

  recordPriceSnapshot(data: {
    playerId: string;
    buyNowMin: number;
    averagePrice: number;
    recommendedBuy?: number | null;
    eaTax: number;
    netProfit?: number | null;
    roiPercent?: number | null;
    marginPercent?: number | null;
    signal?: 'BUY_NOW' | 'WAIT' | 'AVOID' | null;
    platform: string;
    source: string;
  }) {
    return prisma.playerPrice.create({ data });
  },

  recordHistoryPoint(data: {
    playerId: string;
    price: number;
    platform: string;
    source: string;
  }) {
    return prisma.priceHistory.create({ data });
  },

  getHistorySince(playerId: string, since: Date) {
    return prisma.priceHistory.findMany({
      where: { playerId, recordedAt: { gte: since } },
      orderBy: { recordedAt: 'asc' },
    });
  },

  getLatestPrice(playerId: string) {
    return prisma.playerPrice.findFirst({
      where: { playerId },
      orderBy: { detectedAt: 'desc' },
    });
  },
};
