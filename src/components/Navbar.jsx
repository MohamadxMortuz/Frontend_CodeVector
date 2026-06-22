import ThemeToggle from './ThemeToggle';

export default function Navbar({ onToggleTheme, theme, onMenuToggle }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-lg dark:border-white/[0.07] dark:bg-[#080d1a]/80 lg:left-64">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:h-20 sm:px-6 lg:px-10">
        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 lg:hidden"
          onClick={onMenuToggle}
          aria-label="Open menu"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M4 7h16M4 12h16M4 17h16" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        </button>

        <div className="relative min-w-0 max-w-md flex-1">
          <svg className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="6.5" strokeWidth="1.7" />
            <path d="m16 16 4 4" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            placeholder="Search products"
            aria-label="Search products"
            className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/80 pl-10 pr-4 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-100 dark:focus:border-indigo-400/60 dark:focus:bg-white/[0.06]"
          />
        </div>

        <div className="ml-auto flex h-10 items-center">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
