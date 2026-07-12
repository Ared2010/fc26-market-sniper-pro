'use client';

import { Radar, Pause, Play } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { Header } from '@/components/layout/Header';
import { PlayerFilters } from '@/components/filters/PlayerFilters';
import { DealRow } from '@/components/cards/DealRow';
import { TableRowSkeleton } from '@/components/skeletons/TableRowSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { useSniperDeals } from '@/hooks/useSniperDeals';
import { useFiltersStore } from '@/store/useFiltersStore';
import { useSniperStore } from '@/store/useSniperStore';
import { formatRelativeTime } from '@/utils/formatters';

const pollingOptions = [
  { label: '5 secondi', value: 5_000 },
  { label: '15 secondi', value: 15_000 },
  { label: '30 secondi', value: 30_000 },
  { label: '1 minuto', value: 60_000 },
];

export default function SniperPage() {
  const { filters } = useFiltersStore();
  const { data: deals, isLoading, isError, dataUpdatedAt } = useSniperDeals(filters);
  const { pollingIntervalMs, isPollingEnabled, setPollingInterval, togglePolling } =
    useSniperStore();

  return (
    <AppShell>
      <Header
        title="Sniper Mode"
        subtitle="Occasioni di mercato ordinate per profitto netto, con aggiornamento automatico"
      />

      <main className="flex-1 space-y-6 p-6">
        <PlayerFilters />

        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-background-panel p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Radar size={16} className="text-accent" />
            Ultimo aggiornamento: {formatRelativeTime(new Date(dataUpdatedAt).toISOString())}
          </div>

          <div className="flex items-center gap-3">
            <Select
              value={pollingIntervalMs}
              onChange={(e) => setPollingInterval(Number(e.target.value))}
              className="w-40"
            >
              {pollingOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  Ogni {opt.label}
                </option>
              ))}
            </Select>
            <Button
              variant={isPollingEnabled ? 'secondary' : 'accent'}
              onClick={() => togglePolling(!isPollingEnabled)}
            >
              {isPollingEnabled ? <Pause size={16} /> : <Play size={16} />}
              {isPollingEnabled ? 'Pausa' : 'Riprendi'}
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-background-panel">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border text-xs uppercase text-slate-500">
                  <th className="px-4 py-3 font-medium">Giocatore</th>
                  <th className="px-4 py-3 font-medium">Info</th>
                  <th className="px-4 py-3 font-medium">Buy Now</th>
                  <th className="px-4 py-3 font-medium">Consigliato</th>
                  <th className="px-4 py-3 font-medium">Profitto</th>
                  <th className="px-4 py-3 font-medium">ROI</th>
                  <th className="px-4 py-3 font-medium">Rilevato</th>
                  <th className="px-4 py-3 font-medium">Segnale</th>
                </tr>
              </thead>
              <tbody>
                {isLoading &&
                  Array.from({ length: 8 }).map((_, i) => (
                    <TableRowSkeleton key={i} columns={8} />
                  ))}
                {!isLoading && deals?.map((deal) => <DealRow key={deal.player.id} deal={deal} />)}
              </tbody>
            </table>
          </div>

          {!isLoading && (isError || !deals || deals.length === 0) && (
            <div className="p-6">
              <EmptyState
                title={isError ? 'Nessuna sorgente dati collegata' : 'Nessuna occasione trovata'}
                description={
                  isError
                    ? 'Lo Sniper Mode necessita di un MarketProvider reale configurato lato server per funzionare.'
                    : 'Il monitoraggio è attivo: le occasioni compariranno qui non appena rilevate.'
                }
              />
            </div>
          )}
        </div>
      </main>
    </AppShell>
  );
}
