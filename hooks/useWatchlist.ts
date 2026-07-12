import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { watchlistService } from '@/services/watchlistService';

export function useWatchlist() {
  return useQuery({
    queryKey: ['watchlist'],
    queryFn: () => watchlistService.list(),
  });
}

export function useAddToWatchlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      playerId,
      targetPrice,
      notifyOnDrop,
    }: {
      playerId: string;
      targetPrice?: number;
      notifyOnDrop?: boolean;
    }) => watchlistService.add(playerId, targetPrice, notifyOnDrop),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['watchlist'] }),
  });
}

export function useUpdateWatchlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      targetPrice,
      notifyOnDrop,
    }: {
      id: string;
      targetPrice?: number;
      notifyOnDrop?: boolean;
    }) => watchlistService.update(id, targetPrice, notifyOnDrop),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['watchlist'] }),
  });
}

export function useRemoveFromWatchlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => watchlistService.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['watchlist'] }),
  });
}
