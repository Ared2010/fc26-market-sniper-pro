import { useQuery } from '@tanstack/react-query';
import { playerService } from '@/services/playerService';

export function usePlayerPrice(playerId: string | null) {
  return useQuery({
    queryKey: ['players', playerId, 'price'],
    queryFn: () => playerService.getPrice(playerId as string),
    enabled: !!playerId,
    refetchInterval: 30_000,
  });
}
