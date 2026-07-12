import { watchlistController } from '@/lib/controllers/watchlist.controller';

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  return watchlistController.remove(params.id);
}
