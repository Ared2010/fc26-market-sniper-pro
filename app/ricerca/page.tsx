'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Header } from '@/components/layout/Header';
import { PlayerFilters } from '@/components/filters/PlayerFilters';
import { PlayerCard } from '@/components/cards/PlayerCard';
import { PlayerCardSkeletonGrid } from '@/components/skeletons/PlayerCardSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { usePlayerSearch } from '@/hooks/usePlayerSearch';
import { useFiltersStore } from '@/store/useFiltersStore';

export default function RicercaPage() {
  const { filters } = useFiltersStore();
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = usePlayerSearch(filters, page, 24);

  return (
    <AppShell>
      <Header
        title="Ricerca giocatori"
        subtitle="Trova carte per nome e applica filtri avanzati per individuare le migliori occasioni"
      />

      <main className="flex-1 space-y-6 p-6">
        <PlayerFilters />

        {isLoading && <PlayerCardSkeletonGrid count={12} />}

        {!isLoading && (isError || !data || data.items.length === 0) && (
          <EmptyState
            title={isError ? 'Nessuna sorgente dati collegata' : 'Nessun risultato'}
            description={
              isError
                ? 'La ricerca richiede un MarketProvider reale configurato lato server (variabile MARKET_PROVIDER).'
                : 'Prova a modificare i filtri di ricerca.'
            }
          />
        )}

        {!isLoading && data && data.items.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {data.items.map((player) => (
                <PlayerCard key={player.id} player={player} />
              ))}
            </div>

            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">
                {data.total} risultati totali · Pagina {data.page}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Precedente
                </Button>
                <Button
                  variant="secondary"
                  disabled={data.items.length < data.pageSize}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Successiva
                </Button>
              </div>
            </div>
          </>
        )}
      </main>
    </AppShell>
  );
}
