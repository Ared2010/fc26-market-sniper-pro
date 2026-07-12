import { NextRequest } from 'next/server';
import { sniperController } from '@/lib/controllers/sniper.controller';

export async function GET(req: NextRequest) {
  return sniperController.list(req);
}
