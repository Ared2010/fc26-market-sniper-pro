import { cn } from '@/utils/cn';

interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  accent?: 'primary' | 'accent' | 'default';
  icon?: React.ReactNode;
}

export function StatCard({ label, value, hint, accent = 'default', icon }: StatCardProps) {
  const accentClass = {
    primary: 'text-primary',
    accent: 'text-accent',
    default: 'text-slate-100',
  }[accent];

  return (
    <div className="rounded-2xl border border-border bg-background-panel p-5">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
        {icon}
      </div>
      <p className={cn('text-2xl font-bold', accentClass)}>{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}
