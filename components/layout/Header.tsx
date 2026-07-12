'use client';

import { useSession, signOut } from 'next-auth/react';
import { Bell, LogOut } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const { data: session } = useSession();

  return (
    <header className="flex items-center justify-between border-b border-border bg-background-panel/60 px-6 py-5 backdrop-blur">
      <div>
        <h1 className="text-xl font-bold text-slate-50">{title}</h1>
        {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <button className="rounded-xl border border-border bg-background-elevated p-2 text-slate-400 hover:text-slate-200">
          <Bell size={18} />
        </button>
        {session?.user && (
          <button
            onClick={() => signOut()}
            className="flex items-center gap-2 rounded-xl border border-border bg-background-elevated px-3 py-2 text-sm text-slate-300 hover:text-slate-100"
          >
            <LogOut size={16} />
            {session.user.name ?? session.user.email}
          </button>
        )}
      </div>
    </header>
  );
}
