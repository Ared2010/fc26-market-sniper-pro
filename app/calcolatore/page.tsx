'use client';

import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { Header } from '@/components/layout/Header';
import { Card, CardHeader } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useCalculator } from '@/hooks/useCalculator';
import { formatCoins, formatPercent } from '@/utils/formatters';

export default function CalcolatorePage() {
  const [buyPrice, setBuyPrice] = useState('');
  const [sellPrice, setSellPrice] = useState('');
  const calculator = useCalculator();

  function handleCalculate() {
    const parsedBuy = Number(buyPrice);
    if (!parsedBuy || parsedBuy <= 0) return;

    calculator.mutate({
      buyPrice: parsedBuy,
      sellPrice: sellPrice ? Number(sellPrice) : undefined,
    });
  }

  const result = calculator.data;

  return (
    <AppShell>
      <Header
        title="Calcolatore profitto"
        subtitle="Calcola tassa EA, profitto netto, ROI e margine su ogni operazione"
      />

      <main className="flex-1 p-6">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader title="Dati operazione" subtitle="Inserisci il prezzo di acquisto" />
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-500">
                  Prezzo di acquisto (crediti)
                </label>
                <Input
                  type="number"
                  min={1}
                  placeholder="Es. 50000"
                  value={buyPrice}
                  onChange={(e) => setBuyPrice(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-500">
                  Prezzo di vendita previsto (opzionale)
                </label>
                <Input
                  type="number"
                  min={1}
                  placeholder="Se vuoto, viene usato il prezzo minimo di pareggio"
                  value={sellPrice}
                  onChange={(e) => setSellPrice(e.target.value)}
                />
              </div>

              <Button
                onClick={handleCalculate}
                disabled={!buyPrice || calculator.isPending}
                className="w-full"
              >
                <Calculator size={16} />
                Calcola
              </Button>
            </div>
          </Card>

          <Card>
            <CardHeader title="Risultato" subtitle="Tassa EA del 5% inclusa nel calcolo" />
            {!result && (
              <p className="text-sm text-slate-500">
                Inserisci un prezzo di acquisto e premi &quot;Calcola&quot; per vedere il risultato.
              </p>
            )}

            {result && (
              <div className="space-y-3">
                <ResultRow label="Tassa EA (5%)" value={formatCoins(result.eaTax)} />
                <ResultRow
                  label="Prezzo minimo di vendita"
                  value={formatCoins(result.minSellPrice)}
                />
                <ResultRow
                  label="Profitto netto"
                  value={formatCoins(result.netProfit)}
                  highlight={result.netProfit >= 0 ? 'positive' : 'negative'}
                />
                <ResultRow label="ROI" value={formatPercent(result.roiPercent)} />
                <ResultRow label="Margine" value={formatPercent(result.marginPercent)} />
              </div>
            )}
          </Card>
        </div>
      </main>
    </AppShell>
  );
}

function ResultRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: 'positive' | 'negative';
}) {
  const color =
    highlight === 'positive'
      ? 'text-accent'
      : highlight === 'negative'
      ? 'text-danger'
      : 'text-slate-100';

  return (
    <div className="flex items-center justify-between border-b border-border pb-2 last:border-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className={`text-sm font-semibold ${color}`}>{value}</span>
    </div>
  );
}
