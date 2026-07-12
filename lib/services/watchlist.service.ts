import { watchlistRepository } from '@/lib/repositories/watchlist.repository';
import { notificationRepository } from '@/lib/repositories/notification.repository';
import { getMarketProvider } from '@/features/market-provider/registry';
import type { WatchlistEntry } from '@/types/market';

/**
 * Service per la gestione della watchlist personale:
 * - CRUD sulle voci salvate (persistite via Prisma)
 * - arricchimento con il prezzo corrente (via MarketProvider)
 * - generazione di notifiche quando il prezzo target viene raggiunto
 */
export const watchlistService = {
  async listForUser(userId: string): Promise<WatchlistEntry[]> {
    const entries = await watchlistRepository.findByUser(userId);
    const provider = getMarketProvider();

    const enriched = await Promise.all(
      entries.map(async (entry) => {
        const currentPrice = await provider.getPlayerPrice(entry.playerId).catch(() => null);
        return {
          id: entry.id,
          player: {
            id: entry.player.id,
            externalId: entry.player.externalId,
            name: entry.player.name,
            overall: entry.player.overall,
            position: entry.player.position,
            club: entry.player.club,
            league: entry.player.league,
            nationality: entry.player.nationality,
            cardType: entry.player.cardType,
            rarity: entry.player.rarity,
            imageUrl: entry.player.imageUrl,
          },
          targetPrice: entry.targetPrice,
          notifyOnDrop: entry.notifyOnDrop,
          currentPrice,
          createdAt: entry.createdAt.toISOString(),
        } satisfies WatchlistEntry;
      })
    );

    return enriched;
  },

  add(userId: string, playerId: string, targetPrice?: number, notifyOnDrop = true) {
    return watchlistRepository.add(userId, playerId, targetPrice, notifyOnDrop);
  },

  update(id: string, data: { targetPrice?: number; notifyOnDrop?: boolean }) {
    return watchlistRepository.update(id, data);
  },

  remove(id: string) {
    return watchlistRepository.remove(id);
  },

  /**
   * Controlla gli aggiornamenti di prezzo per la watchlist di un utente e
   * genera notifiche quando il prezzo target impostato viene raggiunto.
   * Pensato per essere invocato da un job schedulato o dal polling client.
   */
  async checkPriceDrops(userId: string): Promise<number> {
    const entries = await watchlistRepository.findByUser(userId);
    const provider = getMarketProvider();
    const playerIds = entries.map((e) => e.playerId);
    if (playerIds.length === 0) return 0;

    const updates = await provider.getWatchlistUpdates(playerIds);
    let notified = 0;

    for (const update of updates) {
      const entry = entries.find((e) => e.playerId === update.playerId);
      if (!entry || !entry.notifyOnDrop || !entry.targetPrice) continue;

      if (update.price.buyNowMin <= entry.targetPrice) {
        await notificationRepository.create({
          userId,
          title: 'Prezzo target raggiunto',
          message: `${entry.player.name} è ora disponibile a ${update.price.buyNowMin} crediti (target: ${entry.targetPrice}).`,
          type: 'price_drop',
          metadata: { playerId: entry.playerId, price: update.price.buyNowMin },
        });
        notified += 1;
      }
    }

    return notified;
  },
};
