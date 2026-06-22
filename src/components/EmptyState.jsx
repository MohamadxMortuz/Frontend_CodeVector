export default function EmptyState() {
  return (
    <div className="glass-card mx-auto max-w-lg p-8 text-center">
      <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-white/[0.06] dark:text-slate-300">
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 13V7a2 2 0 00-2-2H6a2 2 0 00-2 2v6m16 0v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4m16 0H4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      <h3 className="text-lg font-semibold text-slate-950 dark:text-white">No products found</h3>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Try a different category or refresh the list.</p>
    </div>
  );
}
