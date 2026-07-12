'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Search,
  Crosshair,
  Star,
  Calculator,
  Target,
} from 'lucide-react';
import { cn } from '@/utils/cn';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/ricerca', label: 'Ricerca giocatori', icon: Search },
  { href: '/sniper', label: 'Sniper Mode', icon: Crosshair },
  { href: '/watchlist', label: 'Watchlist', icon: Star },
  { href: '/calcolatore', label: 'Calcolatore', icon: Calculator },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-background-panel lg:flex lg:flex-col">
      <div className="flex items-center gap-2 px-6 py-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
          <Target size={18} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-bold leading-none text-slate-100">FC 26 Market</p>
          <p className="text-xs font-medium leading-none text-accent">Sniper Pro</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname?.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-primary/10 text-primary border border-primary/30'
                  : 'text-slate-400 hover:bg-background-elevated hover:text-slate-200'
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="px-6 py-5 text-xs text-slate-600">
        DPM sniper · FC 26 Market Sniper Pro
      </div>
    </aside>
  );
}
