import { useQuery } from '@tanstack/react-query';
import { sniperService } from '@/services/sniperService';
import { useSniperStore } from '@/store/useSniperStore';
import type { PlayerSearchFilters } from '@/types/market';

/**
 * Hook per lo Sniper Mode: interroga periodicamente le ultime occasioni
 * di mercato, con intervallo di polling configurabile dallo store.
 */
export function useSniperDeals(filters?: PlayerSearchFilters) {
  const pollingIntervalMs = useSniperStore((s) => s.pollingIntervalMs);
  const isPollingEnabled = useSniperStore((s) => s.isPollingEnabled);

  return useQuery({
    queryKey: ['sniper', 'deals', filters],
    queryFn: () => sniperService.getTopDeals(filters),
    refetchInterval: isPollingEnabled ? pollingIntervalMs : false,
  });
}
