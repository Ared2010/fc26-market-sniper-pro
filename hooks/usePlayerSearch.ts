import { useQuery } from '@tanstack/react-query';
import { playerService } from '@/services/playerService';
import type { PlayerSearchFilters } from '@/types/market';

/** Hook per la ricerca giocatori con filtri, con caching via React Query. */
export function usePlayerSearch(
  filters: PlayerSearchFilters,
  page = 1,
  pageSize = 25,
  enabled = true
) {
  return useQuery({
    queryKey: ['players', 'search', filters, page, pageSize],
    queryFn: () => playerService.search(filters, page, pageSize),
    enabled,
    placeholderData: (prev) => prev,
  });
}
