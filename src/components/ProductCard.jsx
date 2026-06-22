function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatPrice(value) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(Number(value));
}

export default function ProductCard({ product }) {
  return (
    <article className="glass-card flex min-h-64 flex-col p-5 transition-colors duration-200 hover:border-slate-300 dark:hover:border-white/[0.14] sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <h3 className="min-w-0 text-base font-semibold leading-6 text-slate-950 dark:text-white">{product.name}</h3>
        <span className="category-badge shrink-0">{product.category}</span>
      </div>

      <p className="mt-6 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{formatPrice(product.price)}</p>

      <dl className="mt-auto space-y-3 border-t border-slate-200/80 pt-5 text-sm dark:border-white/[0.07]">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-slate-500 dark:text-slate-500">Created</dt>
          <dd className="text-right font-medium text-slate-700 dark:text-slate-300">{formatDate(product.created_at)}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-slate-500 dark:text-slate-500">Updated</dt>
          <dd className="text-right font-medium text-slate-700 dark:text-slate-300">{formatDate(product.updated_at)}</dd>
        </div>
      </dl>
    </article>
  );
}
