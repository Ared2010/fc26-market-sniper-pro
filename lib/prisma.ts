import { PrismaClient } from '@prisma/client';

/**
 * Singleton del client Prisma, con protezione dall'hot-reload di Next.js
 * in sviluppo (evita di aprire connessioni multiple al database).
 */
declare global {
  // eslint-disable-next-line no-var
  var prismaGlobal: PrismaClient | undefined;
}

export const prisma =
  global.prismaGlobal ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  global.prismaGlobal = prisma;
}
