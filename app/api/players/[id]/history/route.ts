import { NextRequest } from 'next/server';
import { playerController } from '@/lib/controllers/player.controller';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  return playerController.history(params.id, req);
}
