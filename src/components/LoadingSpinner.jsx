export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center gap-3 py-8 text-sm text-slate-500 dark:text-slate-400">
      <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-800 dark:border-white/20 dark:border-t-white" />
      <span>{label}</span>
    </div>
  );
}
