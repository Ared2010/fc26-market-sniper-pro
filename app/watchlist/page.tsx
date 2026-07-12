'use client';

import { useState } from 'react';
import { Star, Trash2, Bell, BellOff } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { Header } from '@/components/layout/Header';
import { PlayerCard } from '@/components/cards/PlayerCard';
import { PlayerCardSkeletonGrid } from '@/components/skeletons/PlayerCardSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { PriceHistoryChart } from '@/components/charts/PriceHistoryChart';
import { Card, CardHeader } from '@/components/ui/Card';
import {
  useWatchlist,
  useRemoveFromWatchlist,
  useUpdateWatchlist,
} from '@/hooks/useWatchlist';
import { usePlayerHistory } from '@/hooks/usePlayerHistory';
import type { HistoryRange } from '@/types/market';

export default function WatchlistPage() {
  const { data: entries, isLoading, isError } = useWatchlist();
  const remove = useRemoveFromWatchlist();
  const update = useUpdateWatchlist();
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);
  const [range, setRange] = useState<HistoryRange>('7d');
  const { data: history, isLoading: historyLoading } = usePlayerHistory(selectedPlayerId, range);

  return (
    <AppShell>
      <Header
        title="Watchlist"
        subtitle="Carte preferite monitorate con notifiche sul prezzo target"
      />

      <main className="flex-1 space-y-6 p-6">
        {isLoading && <PlayerCardSkeletonGrid count={8} />}

        {!isLoading && (isError || !entries || entries.length === 0) && (
          <EmptyState
            icon={<Star className="text-slate-600" size={28} />}
            title={isError ? 'Impossibile caricare la watchlist' : 'La tua watchlist è vuota'}
            description={
              isError
                ? 'Verifica di aver eseguito l\'accesso e che il database sia raggiungibile.'
                : 'Aggiungi carte dalla pagina Ricerca giocatori per monitorarne il prezzo qui.'
            }
          />
        )}

        {!isLoading && entries && entries.length > 0 && (
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:col-span-2">
              {entries.map((entry) => (
                <PlayerCard
                  key={entry.id}
                  player={entry.player}
                  price={entry.currentPrice}
                  onClick={() => setSelectedPlayerId(entry.player.id)}
                  action={
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          placeholder="Prezzo target"
                          defaultValue={entry.targetPrice ?? ''}
                          onBlur={(e) =>
                            update.mutate({
                              id: entry.id,
                              targetPrice: e.target.value ? Number(e.target.value) : undefined,
                            })
                          }
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          className="flex-1"
                          onClick={() =>
                            update.mutate({ id: entry.id, notifyOnDrop: !entry.notifyOnDrop })
                          }
                        >
                          {entry.notifyOnDrop ? <Bell size={14} /> : <BellOff size={14} />}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="flex-1 text-danger"
                          onClick={() => remove.mutate(entry.id)}
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </div>
                  }
                />
              ))}
            </div>

            <Card>
              <CardHeader
                title="Storico prezzo"
                subtitle={
                  selectedPlayerId
                    ? 'Ultime 24 ore / 7 giorni / 30 giorni'
                    : 'Seleziona una carta per vedere lo storico'
                }
                action={
                  selectedPlayerId && (
                    <div className="flex gap-1">
                      {(['24h', '7d', '30d'] as HistoryRange[]).map((r) => (
                        <button
                          key={r}
                          onClick={() => setRange(r)}
                          className={`rounded-lg px-2 py-1 text-xs ${
                            range === r
                              ? 'bg-primary text-white'
                              : 'bg-background-elevated text-slate-400'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  )
                }
              />

              {!selectedPlayerId && (
                <EmptyState title="Nessuna carta selezionata" description="Clicca su una carta della watchlist per vedere il grafico storico." />
              )}

              {selectedPlayerId && historyLoading && (
                <div className="h-64 animate-pulse rounded-xl bg-background-elevated" />
              )}

              {selectedPlayerId && !historyLoading && history && (
                <PriceHistoryChart history={history} />
              )}

              {selectedPlayerId && !historyLoading && !history && (
                <EmptyState
                  title="Storico non disponibile"
                  description="Nessuna sorgente dati configurata per recuperare lo storico prezzi."
                />
              )}
            </Card>
          </div>
        )}
      </main>
    </AppShell>
  );
}
