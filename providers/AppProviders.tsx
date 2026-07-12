'use client';

import { AuthProvider } from './AuthProvider';
import { QueryProvider } from './QueryProvider';

/** Composizione unica di tutti i provider globali dell'applicazione. */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <QueryProvider>{children}</QueryProvider>
    </AuthProvider>
  );
}
