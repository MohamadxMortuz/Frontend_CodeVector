function formatDate(value) {
  return new Date(value).toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatPrice(value) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
  }).format(Number(value));
}

export default function ProductCard({ product, index }) {
  return (
    <article
      className="card-surface group animate-fade-in-up p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-zinc-200/60 dark:hover:shadow-black/30"
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold leading-snug tracking-tight group-hover:text-zinc-700 dark:group-hover:text-zinc-200">
          {product.name}
        </h3>
        <span className="shrink-0 rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          {product.category}
        </span>
      </div>

      <p className="text-2xl font-bold tracking-tight">{formatPrice(product.price)}</p>

      <dl className="mt-4 space-y-2 border-t border-zinc-100 pt-4 text-sm dark:border-zinc-800">
        <div className="flex justify-between gap-4">
          <dt className="text-zinc-500 dark:text-zinc-400">Created</dt>
          <dd className="text-right text-zinc-700 dark:text-zinc-300">{formatDate(product.created_at)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-zinc-500 dark:text-zinc-400">Updated</dt>
          <dd className="text-right text-zinc-700 dark:text-zinc-300">{formatDate(product.updated_at)}</dd>
        </div>
      </dl>
    </article>
  );
}
