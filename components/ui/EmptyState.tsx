interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

/**
 * Stato vuoto standard, usato ad esempio quando il MarketProvider non è
 * ancora configurato: comunica chiaramente la situazione senza mostrare
 * mai dati fittizi.
 */
export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-background-panel/50 px-6 py-14 text-center">
      {icon}
      <h3 className="text-base font-semibold text-slate-200">{title}</h3>
      {description && <p className="max-w-md text-sm text-slate-500">{description}</p>}
      {action}
    </div>
  );
}
