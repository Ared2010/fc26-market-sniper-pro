import { create } from 'zustand';
import type { PlayerSearchFilters } from '@/types/market';

interface FiltersState {
  filters: PlayerSearchFilters;
  setFilters: (filters: PlayerSearchFilters) => void;
  updateFilter: <K extends keyof PlayerSearchFilters>(
    key: K,
    value: PlayerSearchFilters[K]
  ) => void;
  resetFilters: () => void;
}

const initialFilters: PlayerSearchFilters = {};

/**
 * Store globale per i filtri di ricerca condivisi tra Ricerca giocatori
 * e Sniper Mode, così l'utente non li perde navigando tra le pagine.
 */
export const useFiltersStore = create<FiltersState>((set) => ({
  filters: initialFilters,
  setFilters: (filters) => set({ filters }),
  updateFilter: (key, value) =>
    set((state) => ({ filters: { ...state.filters, [key]: value } })),
  resetFilters: () => set({ filters: initialFilters }),
}));
