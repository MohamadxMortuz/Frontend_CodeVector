import { CATEGORIES } from '../api/products';

export default function FilterBar({ category, onCategoryChange, onRefresh }) {
  return (
    <section className="glass-card p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <label className="text-sm text-zinc-300 mr-2">Category</label>
        <div className="relative">
          <select value={category} onChange={(e) => onCategoryChange(e.target.value)} className="rounded-lg bg-white/3 px-3 py-2 pr-8 text-sm">
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-zinc-300">▾</div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-sm text-zinc-300">Filter: <span className="font-medium ml-2 text-white">{category}</span></div>
        <button className="glass-btn" onClick={onRefresh}>Refresh</button>
      </div>
    </section>
  );
}
