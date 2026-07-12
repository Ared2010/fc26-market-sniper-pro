import { NextRequest } from 'next/server';
import { playerController } from '@/lib/controllers/player.controller';

export async function GET(req: NextRequest) {
  return playerController.search(req);
}
