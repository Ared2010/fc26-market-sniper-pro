import type { RecommendationSignal } from '@/types/market';

/** Mappa i segnali di raccomandazione su etichette e colori dell'interfaccia. */
export const signalConfig: Record<
  RecommendationSignal,
  { label: string; emoji: string; className: string }
> = {
  BUY_NOW: {
    label: 'Compra subito',
    emoji: '🟢',
    className: 'bg-accent/10 text-accent border-accent/30',
  },
  WAIT: {
    label: 'Attendi',
    emoji: '🟡',
    className: 'bg-warning/10 text-warning border-warning/30',
  },
  AVOID: {
    label: 'Non conveniente',
    emoji: '🔴',
    className: 'bg-danger/10 text-danger border-danger/30',
  },
};
