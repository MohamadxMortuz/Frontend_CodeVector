import { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { useProducts } from './hooks/useProducts';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsCards from './components/StatsCards';
import FilterSection from './components/FilterSection';
import ProductGrid from './components/ProductGrid';
import LoadMoreButton from './components/LoadMoreButton';
import ErrorState from './components/ErrorState';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [category, setCategory] = useState('All');
  const [mobileOpen, setMobileOpen] = useState(false);

  const {
    products,
    nextCursor,
    loading,
    loadingMore,
    error,
    loadFirstPage,
    loadMore,
    paginationStatus,
  } = useProducts(category);

  const handleCategoryChange = (value) => {
    setCategory(value);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        mobileOpen={mobileOpen}
        onMobileToggle={() => setMobileOpen((prev) => !prev)}
      />

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <Hero />

        <StatsCards
          totalLoaded={products.length}
          currentCategory={category}
          paginationStatus={paginationStatus}
        />

        <FilterSection
          category={category}
          onCategoryChange={handleCategoryChange}
          onRefresh={loadFirstPage}
          loading={loading}
        />

        {error && !loading ? (
          <ErrorState message={error} onRetry={loadFirstPage} />
        ) : (
          <>
            <ProductGrid products={products} loading={loading} />

            {!loading && products.length > 0 && (
              <LoadMoreButton
                onClick={loadMore}
                loading={loadingMore}
                hasMore={Boolean(nextCursor)}
                totalLoaded={products.length}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
