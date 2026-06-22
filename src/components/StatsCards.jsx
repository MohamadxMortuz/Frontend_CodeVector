function StatCard({ label, value, hint, icon }) {
  return (
    <div className="glass-card min-w-0 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 truncate text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{value}</p>
          {hint && <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{hint}</p>}
        </div>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-400">
          {icon}
        </div>
      </div>
    </div>
  );
}

const iconClass = 'h-4 w-4';

export default function StatsCards({ totalLoaded, currentCategory, paginationStatus }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Total loaded" value={totalLoaded.toLocaleString()} hint="Products fetched" icon={<svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 7.5 12 4l7 3.5v9L12 20l-7-3.5zM5 7.5l7 3.5 7-3.5M12 11v9" strokeWidth="1.6" strokeLinejoin="round" /></svg>} />
      <StatCard label="Current category" value={currentCategory} icon={<svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v4H4zM14 15h6v4h-6z" strokeWidth="1.6" strokeLinejoin="round" /></svg>} />
      <StatCard label="Pagination status" value={paginationStatus} icon={<svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M8 6h11M8 12h11M8 18h11M4 6h.01M4 12h.01M4 18h.01" strokeWidth="1.7" strokeLinecap="round" /></svg>} />
      <StatCard label="Database size" value="200,000+" icon={<svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor"><ellipse cx="12" cy="6" rx="7" ry="3" strokeWidth="1.6" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" strokeWidth="1.6" /></svg>} />
    </div>
  );
}
