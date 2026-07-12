import type { MarketDeal } from '@/types/market';
import { formatCoins, formatPercent, formatRelativeTime } from '@/utils/formatters';
import { signalConfig } from '@/utils/signal';

export function DealRow({ deal }: { deal: MarketDeal }) {
  const signal = deal.price.signal ? signalConfig[deal.price.signal] : null;

  return (
    <tr className="border-b border-border last:border-0 hover:bg-background-elevated/50">
      <td className="px-4 py-3 text-sm font-medium text-slate-100">{deal.player.name}</td>
      <td className="px-4 py-3 text-sm text-slate-400">
        {deal.player.overall} · {deal.player.position}
      </td>
      <td className="px-4 py-3 text-sm text-slate-300">{formatCoins(deal.price.buyNowMin)}</td>
      <td className="px-4 py-3 text-sm text-slate-300">{formatCoins(deal.price.recommendedBuy)}</td>
      <td className="px-4 py-3 text-sm font-semibold text-accent">
        {formatCoins(deal.price.netProfit)}
      </td>
      <td className="px-4 py-3 text-sm text-slate-300">{formatPercent(deal.price.roiPercent)}</td>
      <td className="px-4 py-3 text-xs text-slate-500">{formatRelativeTime(deal.detectedAt)}</td>
      <td className="px-4 py-3">
        {signal && (
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-semibold ${signal.className}`}
          >
            {signal.emoji} {signal.label}
          </span>
        )}
      </td>
    </tr>
  );
}
