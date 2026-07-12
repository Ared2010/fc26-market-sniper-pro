import type { PlayerPriceSnapshot, RecommendationSignal } from '@/types/market';

/**
 * PriceAnalyzer
 * ----------------------------------------------------------------------
 * Modulo dedicato esclusivamente alla logica di analisi dei prezzi.
 * Non dipende in alcun modo dal MarketProvider: riceve in input uno
 * snapshot di prezzo già normalizzato e restituisce un giudizio.
 *
 * Segnali prodotti:
 *  - BUY_NOW  🟢 Compra subito
 *  - WAIT     🟡 Attendi
 *  - AVOID    🔴 Non conveniente
 * ----------------------------------------------------------------------
 */

export const EA_TAX_RATE = 0.05; // tassa EA sulla vendita, 5%

export interface PriceAnalysisInput {
  buyNowMin: number;
  averagePrice: number;
  /** Prezzo storico medio a 7/30 giorni, se disponibile, per una stima più solida. */
  historicalAverage?: number | null;
}

export interface PriceAnalysisResult {
  recommendedBuy: number;
  eaTax: number;
  netProfit: number;
  roiPercent: number;
  marginPercent: number;
  signal: RecommendationSignal;
}

/** Calcola il prezzo minimo di vendita necessario per andare in pareggio dopo la tassa EA. */
export function calculateBreakEvenSellPrice(buyPrice: number): number {
  return Math.ceil(buyPrice / (1 - EA_TAX_RATE));
}

/** Calcola il profitto netto di una vendita, al netto della tassa EA del 5%. */
export function calculateNetProfit(buyPrice: number, sellPrice: number): number {
  const eaTax = Math.round(sellPrice * EA_TAX_RATE);
  return sellPrice - eaTax - buyPrice;
}

/** Calcola il ROI percentuale rispetto al prezzo di acquisto. */
export function calculateRoi(buyPrice: number, netProfit: number): number {
  if (buyPrice <= 0) return 0;
  return Number(((netProfit / buyPrice) * 100).toFixed(2));
}

/** Calcola il margine percentuale rispetto al prezzo di vendita. */
export function calculateMargin(sellPrice: number, netProfit: number): number {
  if (sellPrice <= 0) return 0;
  return Number(((netProfit / sellPrice) * 100).toFixed(2));
}

/**
 * Analizza uno snapshot di prezzo e produce una raccomandazione operativa.
 *
 * Regole (soglie configurabili, nessuna dipendenza da dati inventati):
 *  - ROI >= 15%           -> BUY_NOW
 *  - ROI compreso 5-15%   -> WAIT
 *  - ROI < 5%             -> AVOID
 */
export function analyzePrice(input: PriceAnalysisInput): PriceAnalysisResult {
  const referenceSell = input.historicalAverage ?? input.averagePrice;
  const recommendedBuy = input.buyNowMin;

  const netProfit = calculateNetProfit(recommendedBuy, referenceSell);
  const eaTax = Math.round(referenceSell * EA_TAX_RATE);
  const roiPercent = calculateRoi(recommendedBuy, netProfit);
  const marginPercent = calculateMargin(referenceSell, netProfit);

  const signal = resolveSignal(roiPercent, netProfit);

  return {
    recommendedBuy,
    eaTax,
    netProfit,
    roiPercent,
    marginPercent,
    signal,
  };
}

function resolveSignal(roiPercent: number, netProfit: number): RecommendationSignal {
  if (netProfit <= 0) return 'AVOID';
  if (roiPercent >= 15) return 'BUY_NOW';
  if (roiPercent >= 5) return 'WAIT';
  return 'AVOID';
}

/** Arricchisce uno snapshot grezzo del provider con i campi calcolati dall'analyzer. */
export function enrichPriceSnapshot(
  snapshot: Omit<
    PlayerPriceSnapshot,
    'recommendedBuy' | 'netProfit' | 'roiPercent' | 'marginPercent' | 'signal' | 'eaTax'
  >
): PlayerPriceSnapshot {
  const analysis = analyzePrice({
    buyNowMin: snapshot.buyNowMin,
    averagePrice: snapshot.averagePrice,
  });

  return {
    ...snapshot,
    recommendedBuy: analysis.recommendedBuy,
    eaTax: EA_TAX_RATE,
    netProfit: analysis.netProfit,
    roiPercent: analysis.roiPercent,
    marginPercent: analysis.marginPercent,
    signal: analysis.signal,
  };
}
