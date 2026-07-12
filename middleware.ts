import { withAuth } from 'next-auth/middleware';

/**
 * Protegge le rotte applicative principali: richiede una sessione valida
 * per accedere a dashboard, ricerca, sniper, watchlist e calcolatore.
 * Le rotte API gestiscono l'autorizzazione autonomamente nei controller.
 */
export default withAuth({
  pages: { signIn: '/login' },
});

export const config = {
  matcher: ['/dashboard/:path*', '/ricerca/:path*', '/sniper/:path*', '/watchlist/:path*', '/calcolatore/:path*'],
};
