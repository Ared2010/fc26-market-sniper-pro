import { playerController } from '@/lib/controllers/player.controller';

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  return playerController.price(params.id);
}
