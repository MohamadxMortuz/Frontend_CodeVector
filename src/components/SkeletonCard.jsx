export default function SkeletonCard() {
  return (
    <div className="glass-card min-h-64 animate-pulse p-5 sm:p-6">
      <div className="flex justify-between gap-4">
        <div className="h-5 w-1/2 rounded bg-slate-200 dark:bg-white/[0.08]" />
        <div className="h-6 w-20 rounded-full bg-slate-200 dark:bg-white/[0.08]" />
      </div>
      <div className="mt-7 h-7 w-24 rounded bg-slate-200 dark:bg-white/[0.08]" />
      <div className="mt-16 space-y-3 border-t border-slate-200/80 pt-5 dark:border-white/[0.07]">
        <div className="h-4 w-full rounded bg-slate-200 dark:bg-white/[0.08]" />
        <div className="h-4 w-5/6 rounded bg-slate-200 dark:bg-white/[0.08]" />
      </div>
    </div>
  );
}
