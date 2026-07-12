import { NextRequest } from 'next/server';
import { watchlistController } from '@/lib/controllers/watchlist.controller';

export async function GET() {
  return watchlistController.list();
}

export async function POST(req: NextRequest) {
  return watchlistController.add(req);
}

export async function PATCH(req: NextRequest) {
  return watchlistController.update(req);
}
