import { CATEGORIES } from '../api/products';

export default function Sidebar({ onCategorySelect, currentCategory, mobileOpen, onClose }) {
  const selectCategory = (category) => {
    onCategorySelect(category);
    onClose();
  };

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-label="Close navigation"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200/80 bg-white/95 px-4 py-5 shadow-xl backdrop-blur-lg transition-transform duration-200 dark:border-white/[0.07] dark:bg-[#0a0f1d]/95 lg:translate-x-0 lg:shadow-none ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-2">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-slate-950 dark:text-white">CodeVector</h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Product Browser</p>
          </div>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/[0.06] lg:hidden"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M6 6l12 12M18 6 6 18" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mt-8 px-2">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">Workspace</p>
          <div className="mt-2 flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2.5 text-sm font-medium text-slate-900 dark:bg-white/[0.06] dark:text-slate-100">
            <svg className="h-4 w-4 text-indigo-500 dark:text-indigo-300" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 5.5h16v13H4zM4 9h16" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            Browse products
          </div>
        </div>

        <nav className="mt-8 min-h-0 flex-1" aria-label="Product categories">
          <p className="px-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">Categories</p>
          <div className="mt-2 max-h-full space-y-0.5 overflow-y-auto pr-1">
            {CATEGORIES.map((category) => {
              const active = category === currentCategory;
              return (
                <button
                  type="button"
                  key={category}
                  onClick={() => selectCategory(category)}
                  className={`relative w-full rounded-lg px-3 py-2 text-left text-sm transition-colors duration-150 ${active ? 'bg-indigo-50 font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-200' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-slate-100'}`}
                >
                  {active && <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.45)]" />}
                  {category}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="mt-5 border-t border-slate-200/80 px-2 pt-5 dark:border-white/[0.07]">
          <p className="text-xs font-medium text-slate-600 dark:text-slate-300">CodeVector API</p>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">200,000 products available</p>
        </div>
      </aside>
    </>
  );
}
