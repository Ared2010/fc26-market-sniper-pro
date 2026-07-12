'use client';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import type { PlayerPriceHistory } from '@/types/market';
import { formatCoins, formatDateTime } from '@/utils/formatters';

export function PriceHistoryChart({ history }: { history: PlayerPriceHistory }) {
  const data = history.points.map((p) => ({
    time: p.recordedAt,
    price: p.price,
  }));

  return (
    <div>
      <div className="mb-4 grid grid-cols-3 gap-3 text-center">
        <MiniStat label="Minimo" value={formatCoins(history.min)} />
        <MiniStat label="Media" value={formatCoins(history.average)} />
        <MiniStat label="Massimo" value={formatCoins(history.max)} />
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1e6fff" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#1e6fff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#232d3f" />
          <XAxis
            dataKey="time"
            tickFormatter={(v) => formatDateTime(v)}
            stroke="#64748b"
            fontSize={11}
            minTickGap={30}
          />
          <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => formatCoins(v)} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#111826',
              border: '1px solid #232d3f',
              borderRadius: 12,
              fontSize: 12,
            }}
            labelFormatter={(v) => formatDateTime(v as string)}
            formatter={(value: number) => [formatCoins(value), 'Prezzo']}
          />
          <Area
            type="monotone"
            dataKey="price"
            stroke="#1e6fff"
            fill="url(#priceGradient)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-background-elevated py-2">
      <p className="text-[11px] uppercase text-slate-500">{label}</p>
      <p className="text-sm font-semibold text-slate-100">{value}</p>
    </div>
  );
}
