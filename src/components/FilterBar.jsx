import { CATEGORIES } from '../api/products';

export default function FilterBar({ category, onCategoryChange, onRefresh, loading }) {
  return (
    <section className="glass-card flex flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
      <div className="w-full sm:max-w-xs">
        <label htmlFor="category" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Category
        </label>
        <div className="relative">
          <select
            id="category"
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            disabled={loading}
            className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-9 text-sm text-slate-800 outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10 disabled:opacity-60 dark:border-white/10 dark:bg-[#0b1120] dark:text-slate-200 dark:focus:border-indigo-400/60"
          >
            {CATEGORIES.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <svg className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="m8 10 4 4 4-4" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <button type="button" className="glass-btn w-full sm:w-auto" onClick={onRefresh} disabled={loading}>
        <svg className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M19 8a7 7 0 1 0 .7 6M19 4v4h-4" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Refresh
      </button>
    </section>
  );
}
