'use client';

import { TrendingUp, Target, Percent, Activity } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { Header } from '@/components/layout/Header';
import { StatCard } from '@/components/cards/StatCard';
import { StatCardSkeleton } from '@/components/skeletons/StatCardSkeleton';
import { DealRow } from '@/components/cards/DealRow';
import { TableRowSkeleton } from '@/components/skeletons/TableRowSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Card, CardHeader } from '@/components/ui/Card';
import { useDashboardStats } from '@/hooks/useDashboardStats';
import { useSniperDeals } from '@/hooks/useSniperDeals';
import { formatCoins, formatPercent } from '@/utils/formatters';

export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: deals, isLoading: dealsLoading, isError: dealsError } = useSniperDeals();

  const latestDeals = (deals ?? []).slice(0, 6);

  return (
    <AppShell>
      <Header
        title="Dashboard"
        subtitle="Panoramica giornaliera del mercato FC 26 Ultimate Team"
      />

      <main className="flex-1 space-y-6 p-6">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statsLoading ? (
            <>
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
            </>
          ) : (
            <>
              <StatCard
                label="Opportunità trovate"
                value={String(stats?.opportunitiesFound ?? 0)}
                hint="Oggi"
                accent="primary"
                icon={<Target size={16} className="text-primary" />}
              />
              <StatCard
                label="Profitto medio"
                value={formatCoins(stats?.averageProfit)}
                hint="Per operazione"
                accent="accent"
                icon={<TrendingUp size={16} className="text-accent" />}
              />
              <StatCard
                label="ROI medio"
                value={formatPercent(stats?.averageRoi)}
                hint="Su acquisti individuati"
                icon={<Percent size={16} className="text-slate-400" />}
              />
              <StatCard
                label="Scansioni totali"
                value={String(stats?.totalScans ?? 0)}
                hint="Oggi"
                icon={<Activity size={16} className="text-slate-400" />}
              />
            </>
          )}
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader
              title="Ultime occasioni"
              subtitle="Le carte con il miglior rapporto profitto/rischio rilevate di recente"
            />
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border text-xs uppercase text-slate-500">
                    <th className="px-4 py-2 font-medium">Giocatore</th>
                    <th className="px-4 py-2 font-medium">Info</th>
                    <th className="px-4 py-2 font-medium">Buy Now</th>
                    <th className="px-4 py-2 font-medium">Consigliato</th>
                    <th className="px-4 py-2 font-medium">Profitto</th>
                    <th className="px-4 py-2 font-medium">ROI</th>
                    <th className="px-4 py-2 font-medium">Rilevato</th>
                    <th className="px-4 py-2 font-medium">Segnale</th>
                  </tr>
                </thead>
                <tbody>
                  {dealsLoading &&
                    Array.from({ length: 5 }).map((_, i) => (
                      <TableRowSkeleton key={i} columns={8} />
                    ))}
                  {!dealsLoading &&
                    latestDeals.map((deal) => (
                      <DealRow key={deal.player.id} deal={deal} />
                    ))}
                </tbody>
              </table>

              {!dealsLoading && latestDeals.length === 0 && (
                <EmptyState
                  title={
                    dealsError
                      ? 'Nessuna sorgente dati di mercato collegata'
                      : 'Nessuna occasione trovata al momento'
                  }
                  description={
                    dealsError
                      ? 'Configura un MarketProvider reale (variabile MARKET_PROVIDER) per iniziare a ricevere dati di mercato live.'
                      : 'Torna a controllare tra qualche minuto: lo Sniper Mode continua a monitorare il mercato in background.'
                  }
                />
              )}
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Andamento mercato"
              subtitle="Profitto medio nel tempo"
            />
            <EmptyState
              title="In attesa di dati storici"
              description="Il grafico si popolerà automaticamente non appena saranno disponibili statistiche aggregate dal database."
            />
          </Card>
        </section>
      </main>
    </AppShell>
  );
}
