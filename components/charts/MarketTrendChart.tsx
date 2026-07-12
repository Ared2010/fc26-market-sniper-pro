'use client';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { formatCoins, formatDateTime } from '@/utils/formatters';

export interface MarketTrendPoint {
  time: string;
  averageProfit: number;
}

/**
 * Grafico dell'andamento del mercato per la dashboard. Riceve dati già
 * calcolati (es. da /api/stats) senza generare valori fittizi.
 */
export function MarketTrendChart({ data }: { data: MarketTrendPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#232d3f" />
        <XAxis
          dataKey="time"
          tickFormatter={(v) => formatDateTime(v)}
          stroke="#64748b"
          fontSize={11}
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
          formatter={(value: number) => [formatCoins(value), 'Profitto medio']}
        />
        <Line
          type="monotone"
          dataKey="averageProfit"
          stroke="#00e6a0"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
