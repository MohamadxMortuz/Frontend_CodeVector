export default function LoadMoreButton({ onClick, loading, hasMore, totalLoaded }) {
  if (!hasMore) {
    if (!totalLoaded) return null;
    return <p className="py-4 text-center text-sm text-slate-500 dark:text-slate-400">You&apos;ve reached the end of the list.</p>;
  }

  return (
    <div className="flex justify-center">
      <button
        type="button"
        onClick={onClick}
        disabled={loading}
        className="inline-flex min-w-44 items-center justify-center rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:from-indigo-500 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading && <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
        {loading ? 'Loading…' : 'Load more products'}
      </button>
    </div>
  );
}
