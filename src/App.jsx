import { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { useProducts } from './hooks/useProducts';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsCards from './components/StatsCards';
import FilterBar from './components/FilterBar';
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
    <div className="min-h-screen relative overflow-x-hidden">
      <Sidebar
        onCategorySelect={handleCategoryChange}
        currentCategory={category}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="lg:pl-64">
        <Navbar onToggleTheme={toggleTheme} theme={theme} onMenuToggle={() => setMobileOpen((s) => !s)} />

        <main className="mx-auto max-w-7xl px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:px-10 lg:pb-16">
          <Hero />

          <div className="mt-10">
            <StatsCards totalLoaded={products.length} currentCategory={category} paginationStatus={paginationStatus} />
          </div>

          <div className="mt-6">
            <FilterBar category={category} onCategoryChange={handleCategoryChange} onRefresh={loadFirstPage} loading={loading} />
          </div>

          <div className="mt-6">
            {error && !loading ? (
              <ErrorState message={error} onRetry={loadFirstPage} />
            ) : (
              <>
                <ProductGrid products={products} loading={loading} />

                <div className="mt-10">
                  <LoadMoreButton
                    onClick={loadMore}
                    loading={loadingMore}
                    hasMore={Boolean(nextCursor)}
                    totalLoaded={products.length}
                  />
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
