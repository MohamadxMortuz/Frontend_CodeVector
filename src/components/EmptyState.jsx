export default function EmptyState() {
  return (
    <div className="card-surface animate-fade-in mx-auto max-w-lg p-10 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V7a2 2 0 00-2-2H6a2 2 0 00-2 2v6m16 0v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4m16 0H4" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold">No products found</h3>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Try a different category or refresh the list.
      </p>
    </div>
  );
}
