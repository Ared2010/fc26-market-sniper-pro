// ============================================================================
// Tipi di dominio condivisi tra provider dati, servizi e UI.
// Questi tipi rappresentano il "contratto" che ogni MarketProvider deve
// rispettare, indipendentemente dalla sorgente dati reale collegata.
// ============================================================================

export type CardType = 'GOLD' | 'SILVER' | 'BRONZE' | 'SPECIAL_EDITION';

export type CardRarity =
  | 'COMMON'
  | 'RARE'
  | 'SPECIAL'
  | 'ICON'
  | 'HERO'
  | 'TOTS'
  | 'TOTY'
  | 'FUTURES_STAR'
  | 'OTHER';

export type RecommendationSignal = 'BUY_NOW' | 'WAIT' | 'AVOID';

export type Platform = 'ps' | 'xbox' | 'pc' | 'common';

/** Rappresentazione anagrafica di una carta giocatore. */
export interface PlayerCard {
  id: string;
  externalId: string;
  name: string;
  overall: number;
  position: string;
  club: string;
  league: string;
  nationality: string;
  cardType: CardType;
  rarity: CardRarity;
  imageUrl: string | null;
}

/** Snapshot di prezzo corrente restituito dal provider dati. */
export interface PlayerPriceSnapshot {
  playerId: string;
  buyNowMin: number;
  averagePrice: number;
  recommendedBuy: number | null;
  eaTax: number;
  netProfit: number | null;
  roiPercent: number | null;
  marginPercent: number | null;
  signal: RecommendationSignal | null;
  platform: Platform;
  detectedAt: string; // ISO date
  source: string;
}

/** Punto storico di prezzo per i grafici. */
export interface PricePoint {
  price: number;
  recordedAt: string; // ISO date
}

export type HistoryRange = '24h' | '7d' | '30d';

export interface PlayerPriceHistory {
  playerId: string;
  range: HistoryRange;
  points: PricePoint[];
  min: number;
  max: number;
  average: number;
}

/** Un affare/opportunità individuata sul mercato. */
export interface MarketDeal {
  player: PlayerCard;
  price: PlayerPriceSnapshot;
  detectedAt: string;
}

/** Filtri di ricerca applicabili alla ricerca giocatori e allo Sniper Mode. */
export interface PlayerSearchFilters {
  query?: string;
  overallMin?: number;
  overallMax?: number;
  rarity?: CardRarity[];
  position?: string[];
  league?: string[];
  club?: string[];
  nationality?: string[];
  cardType?: CardType[];
  priceMin?: number;
  priceMax?: number;
  minProfit?: number;
  platform?: Platform;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

/** Voce di watchlist con dati aggregati per la UI. */
export interface WatchlistEntry {
  id: string;
  player: PlayerCard;
  targetPrice: number | null;
  notifyOnDrop: boolean;
  currentPrice: PlayerPriceSnapshot | null;
  createdAt: string;
}

/** Aggiornamento di watchlist restituito dal provider (polling / push). */
export interface WatchlistUpdate {
  playerId: string;
  price: PlayerPriceSnapshot;
  targetReached: boolean;
}

export interface DashboardStatistics {
  date: string;
  opportunitiesFound: number;
  averageProfit: number | null;
  averageRoi: number | null;
  totalScans: number;
}
