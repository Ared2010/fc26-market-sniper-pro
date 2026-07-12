import Image from 'next/image';
import type { PlayerCard as PlayerCardType, PlayerPriceSnapshot } from '@/types/market';
import { Badge } from '@/components/ui/Badge';
import { formatCoins, formatPercent } from '@/utils/formatters';
import { signalConfig } from '@/utils/signal';

interface PlayerCardProps {
  player: PlayerCardType;
  price?: PlayerPriceSnapshot | null;
  onClick?: () => void;
  action?: React.ReactNode;
}

/** Card visuale di una carta giocatore, con prezzi e segnale d'acquisto. */
export function PlayerCard({ player, price, onClick, action }: PlayerCardProps) {
  const signal = price?.signal ? signalConfig[price.signal] : null;

  return (
    <div
      onClick={onClick}
      className="group flex cursor-pointer flex-col rounded-2xl border border-border bg-background-panel p-4 transition-all hover:border-primary/40 hover:shadow-glow"
    >
      <div className="relative mx-auto mb-3 h-24 w-20">
        {player.imageUrl ? (
          <Image
            src={player.imageUrl}
            alt={player.name}
            fill
            className="object-contain"
            sizes="80px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-lg bg-background-elevated text-2xl font-bold text-slate-600">
            {player.overall}
          </div>
        )}
      </div>

      <h4 className="truncate text-center text-sm font-semibold text-slate-100">{player.name}</h4>
      <p className="mb-2 text-center text-xs text-slate-500">
        {player.overall} OVR · {player.position}
      </p>

      <div className="mb-3 flex flex-wrap justify-center gap-1.5">
        <Badge>{player.club}</Badge>
        <Badge>{player.league}</Badge>
        <Badge>{player.rarity}</Badge>
      </div>

      {price ? (
        <div className="space-y-1 border-t border-border pt-3 text-xs">
          <Row label="Buy Now min." value={formatCoins(price.buyNowMin)} />
          <Row label="Prezzo medio" value={formatCoins(price.averagePrice)} />
          <Row label="Profitto netto" value={formatCoins(price.netProfit)} />
          <Row label="ROI" value={formatPercent(price.roiPercent)} />
        </div>
      ) : (
        <p className="border-t border-border pt-3 text-center text-xs text-slate-600">
          Prezzo non disponibile
        </p>
      )}

      {signal && (
        <div
          className={`mt-3 flex items-center justify-center gap-1 rounded-xl border py-1.5 text-xs font-semibold ${signal.className}`}
        >
          <span>{signal.emoji}</span>
          {signal.label}
        </div>
      )}

      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-200">{value}</span>
    </div>
  );
}
