import { NextRequest } from 'next/server';
import { calculatorController } from '@/lib/controllers/calculator.controller';

export async function POST(req: NextRequest) {
  return calculatorController.calculate(req);
}
