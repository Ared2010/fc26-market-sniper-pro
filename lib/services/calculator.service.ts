import {
  EA_TAX_RATE,
  calculateBreakEvenSellPrice,
  calculateMargin,
  calculateNetProfit,
  calculateRoi,
} from '@/features/price-analyzer/priceAnalyzer';

export interface CalculatorResult {
  eaTax: number;
  netProfit: number;
  minSellPrice: number;
  roiPercent: number;
  marginPercent: number;
}

/**
 * Service per il Calcolatore manuale: dato un prezzo di acquisto
 * (ed eventualmente un prezzo di vendita ipotetico), restituisce
 * tassa EA, profitto, prezzo minimo di vendita, ROI e margine.
 */
export const calculatorService = {
  calculate(buyPrice: number, sellPrice?: number): CalculatorResult {
    const minSellPrice = calculateBreakEvenSellPrice(buyPrice);
    const effectiveSell = sellPrice ?? minSellPrice;

    const netProfit = calculateNetProfit(buyPrice, effectiveSell);
    const eaTax = Math.round(effectiveSell * EA_TAX_RATE);
    const roiPercent = calculateRoi(buyPrice, netProfit);
    const marginPercent = calculateMargin(effectiveSell, netProfit);

    return { eaTax, netProfit, minSellPrice, roiPercent, marginPercent };
  },
};
