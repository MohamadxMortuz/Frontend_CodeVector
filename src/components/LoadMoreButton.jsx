export default function LoadMoreButton({ onClick, loading, hasMore, totalLoaded }) {
  if (!hasMore && totalLoaded > 0) {
    return (
      <p className="py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
        You&apos;ve reached the end of the list.
      </p>
    );
  }

  if (!hasMore) return null;

  return (
    <div className="flex justify-center pt-2">
      <button
        type="button"
        onClick={onClick}
        disabled={loading}
        className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-800 shadow-sm transition hover:scale-[1.02] hover:bg-zinc-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
      >
        {loading && (
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-900 dark:border-zinc-700 dark:border-t-white" />
        )}
        {loading ? 'Loading more...' : 'Load more products'}
      </button>
    </div>
  );
}
