export default function ErrorState({ message, onRetry }) {
  return (
    <div className="glass-card mx-auto max-w-lg p-8 text-center">
      <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400">
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 9v2m0 4h.01M12 5a7 7 0 100 14 7 7 0 000-14z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Something went wrong</h3>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{message}</p>
      <button type="button" onClick={onRetry} className="mt-5 glass-btn">Try again</button>
    </div>
  );
}
