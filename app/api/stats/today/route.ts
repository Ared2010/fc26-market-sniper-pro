import { statisticsController } from '@/lib/controllers/statistics.controller';

export async function GET() {
  return statisticsController.today();
}
