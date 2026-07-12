import { useQuery } from '@tanstack/react-query';
import { statisticsService } from '@/services/statisticsService';

export function useDashboardStats() {
  return useQuery({
    queryKey: ['stats', 'today'],
    queryFn: () => statisticsService.getToday(),
  });
}
