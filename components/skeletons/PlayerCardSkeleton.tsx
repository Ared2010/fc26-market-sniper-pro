export function PlayerCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-border bg-background-panel p-4">
      <div className="mx-auto mb-3 h-24 w-20 rounded-lg bg-background-elevated" />
      <div className="mx-auto mb-2 h-4 w-3/4 rounded bg-background-elevated" />
      <div className="mx-auto mb-4 h-3 w-1/2 rounded bg-background-elevated" />
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-background-elevated" />
        <div className="h-3 w-full rounded bg-background-elevated" />
        <div className="h-3 w-2/3 rounded bg-background-elevated" />
      </div>
    </div>
  );
}

export function PlayerCardSkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {Array.from({ length: count }).map((_, i) => (
        <PlayerCardSkeleton key={i} />
      ))}
    </div>
  );
}
