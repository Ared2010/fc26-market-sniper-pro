'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { useFiltersStore } from '@/store/useFiltersStore';
import { useDebounce } from '@/hooks/useDebounce';
import { useEffect } from 'react';

const rarities = [
  'COMMON', 'RARE', 'SPECIAL', 'ICON', 'HERO', 'TOTS', 'TOTY', 'FUTURES_STAR', 'OTHER',
];
const cardTypes = ['GOLD', 'SILVER', 'BRONZE', 'SPECIAL_EDITION'];
const positions = [
  'POR', 'DC', 'TD', 'TS', 'CDC', 'CC', 'COC', 'AS', 'AD', 'ATT',
];

/**
 * Pannello filtri condiviso tra Ricerca giocatori e Sniper Mode.
 * Sincronizzato con lo store globale useFiltersStore.
 */
export function PlayerFilters() {
  const { filters, updateFilter, resetFilters } = useFiltersStore();
  const [query, setQuery] = useState(filters.query ?? '');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const debouncedQuery = useDebounce(query, 350);

  useEffect(() => {
    updateFilter('query', debouncedQuery || undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  return (
    <div className="rounded-2xl border border-border bg-background-panel p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <Input
            placeholder="Cerca giocatore per nome..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button variant="secondary" onClick={() => setShowAdvanced((v) => !v)}>
          <SlidersHorizontal size={16} />
          Filtri avanzati
        </Button>
        <Button variant="ghost" onClick={resetFilters}>
          Reimposta
        </Button>
      </div>

      {showAdvanced && (
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4 sm:grid-cols-3 lg:grid-cols-4">
          <FilterField label="Overall min.">
            <Input
              type="number"
              min={1}
              max={99}
              value={filters.overallMin ?? ''}
              onChange={(e) =>
                updateFilter('overallMin', e.target.value ? Number(e.target.value) : undefined)
              }
            />
          </FilterField>

          <FilterField label="Overall max.">
            <Input
              type="number"
              min={1}
              max={99}
              value={filters.overallMax ?? ''}
              onChange={(e) =>
                updateFilter('overallMax', e.target.value ? Number(e.target.value) : undefined)
              }
            />
          </FilterField>

          <FilterField label="Posizione">
            <Select
              value={filters.position?.[0] ?? ''}
              onChange={(e) =>
                updateFilter('position', e.target.value ? [e.target.value] : undefined)
              }
            >
              <option value="">Tutte</option>
              {positions.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </Select>
          </FilterField>

          <FilterField label="Rarità">
            <Select
              value={filters.rarity?.[0] ?? ''}
              onChange={(e) =>
                updateFilter(
                  'rarity',
                  e.target.value ? [e.target.value as typeof rarities[number]] : undefined
                )
              }
            >
              <option value="">Tutte</option>
              {rarities.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </FilterField>

          <FilterField label="Tipo carta">
            <Select
              value={filters.cardType?.[0] ?? ''}
              onChange={(e) =>
                updateFilter(
                  'cardType',
                  e.target.value ? [e.target.value as typeof cardTypes[number]] : undefined
                )
              }
            >
              <option value="">Tutti</option>
              {cardTypes.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </FilterField>

          <FilterField label="Prezzo min.">
            <Input
              type="number"
              min={0}
              value={filters.priceMin ?? ''}
              onChange={(e) =>
                updateFilter('priceMin', e.target.value ? Number(e.target.value) : undefined)
              }
            />
          </FilterField>

          <FilterField label="Prezzo max.">
            <Input
              type="number"
              min={0}
              value={filters.priceMax ?? ''}
              onChange={(e) =>
                updateFilter('priceMax', e.target.value ? Number(e.target.value) : undefined)
              }
            />
          </FilterField>

          <FilterField label="Profitto minimo">
            <Input
              type="number"
              min={0}
              value={filters.minProfit ?? ''}
              onChange={(e) =>
                updateFilter('minProfit', e.target.value ? Number(e.target.value) : undefined)
              }
            />
          </FilterField>
        </div>
      )}
    </div>
  );
}

function FilterField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-slate-500">{label}</label>
      {children}
    </div>
  );
}
