export function StatCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-border bg-background-panel p-5">
      <div className="mb-3 h-3 w-1/2 rounded bg-background-elevated" />
      <div className="h-7 w-1/3 rounded bg-background-elevated" />
    </div>
  );
}
