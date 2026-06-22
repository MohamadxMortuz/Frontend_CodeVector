export default function SkeletonCard() {
  return (
    <div className="card-surface animate-pulse p-5">
      <div className="mb-4 flex justify-between gap-3">
        <div className="h-5 w-2/3 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-6 w-16 rounded-full bg-zinc-200 dark:bg-zinc-800" />
      </div>
      <div className="h-8 w-24 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      <div className="mt-4 space-y-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <div className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>
    </div>
  );
}
