import type {
  MarketDeal,
  PaginatedResult,
  PlayerCard,
  PlayerPriceHistory,
  PlayerPriceSnapshot,
  PlayerSearchFilters,
  HistoryRange,
  WatchlistUpdate,
} from '@/types/market';

/**
 * Contratto che OGNI sorgente dati di mercato deve implementare.
 *
 * Il resto dell'applicazione (servizi, API routes, hook React Query, UI)
 * dipende esclusivamente da questa interfaccia, mai da un'implementazione
 * concreta. Questo consente di sostituire la sorgente dati (API ufficiale,
 * provider autorizzato, backend personale, ecc.) senza toccare nient'altro.
 */
export interface MarketProvider {
  /** Nome identificativo del provider (usato per audit/log e campo `source`). */
  readonly name: string;

  /** Ricerca carte giocatore in base a filtri e paginazione. */
  searchPlayers(
    filters: PlayerSearchFilters,
    page?: number,
    pageSize?: number
  ): Promise<PaginatedResult<PlayerCard>>;

  /** Restituisce lo snapshot di prezzo corrente per una carta. */
  getPlayerPrice(playerId: string): Promise<PlayerPriceSnapshot | null>;

  /** Restituisce lo storico prezzi per una carta in un intervallo dato. */
  getPlayerHistory(
    playerId: string,
    range: HistoryRange
  ): Promise<PlayerPriceHistory>;

  /** Restituisce le ultime occasioni/affari rilevati sul mercato. */
  getLatestDeals(filters?: PlayerSearchFilters, limit?: number): Promise<MarketDeal[]>;

  /** Restituisce gli aggiornamenti di prezzo per un set di carte in watchlist. */
  getWatchlistUpdates(playerIds: string[]): Promise<WatchlistUpdate[]>;
}

/** Errore sollevato quando nessun provider dati reale è configurato. */
export class MarketProviderNotConfiguredError extends Error {
  constructor(method: string) {
    super(
      `Nessuna sorgente dati di mercato configurata. Impossibile eseguire "${method}". ` +
        `Configura una variabile d'ambiente MARKET_PROVIDER valida e implementa il provider corrispondente ` +
        `in features/market-provider/providers.`
    );
    this.name = 'MarketProviderNotConfiguredError';
  }
}
