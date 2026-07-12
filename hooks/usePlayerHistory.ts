import { useQuery } from '@tanstack/react-query';
import { playerService } from '@/services/playerService';
import type { HistoryRange } from '@/types/market';

export function usePlayerHistory(playerId: string | null, range: HistoryRange) {
  return useQuery({
    queryKey: ['players', playerId, 'history', range],
    queryFn: () => playerService.getHistory(playerId as string, range),
    enabled: !!playerId,
  });
}
