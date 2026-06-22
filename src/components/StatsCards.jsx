function StatCard({ label, value, hint }) {
  return (
    <div className="card-surface animate-fade-in-up p-5">
      <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
      {hint && <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">{hint}</p>}
    </div>
  );
}

export default function StatsCards({ totalLoaded, currentCategory, paginationStatus }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard
        label="Total loaded"
        value={totalLoaded.toLocaleString()}
        hint="Products fetched in this session"
      />
      <StatCard label="Current category" value={currentCategory} />
      <StatCard label="Pagination status" value={paginationStatus} />
    </div>
  );
}
