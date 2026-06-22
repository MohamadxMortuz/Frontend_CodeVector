import { useCallback, useEffect, useState } from 'react';
import { fetchProducts } from '../api/products';

const PAGE_SIZE = 20;

export function useProducts(category) {
  const [products, setProducts] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const apiCategory = category === 'All' ? undefined : category;

  const loadFirstPage = useCallback(async () => {
    setLoading(true);
    setError(null);
    setProducts([]);
    setNextCursor(null);

    try {
      const data = await fetchProducts({ limit: PAGE_SIZE, category: apiCategory });
      setProducts(data.products);
      setNextCursor(data.nextCursor);
    } catch (err) {
      const isNetwork = err.code === 'ERR_NETWORK' || !err.response;
      setError(
        isNetwork
          ? 'Cannot reach the API. Start the backend (npm start) or check VITE_API_URL.'
          : err.response?.data?.error || err.message || 'Failed to load products'
      );
    } finally {
      setLoading(false);
    }
  }, [apiCategory]);

  const loadMore = useCallback(async () => {
    if (!nextCursor || loadingMore) return;

    setLoadingMore(true);
    setError(null);

    try {
      const data = await fetchProducts({
        limit: PAGE_SIZE,
        cursor: nextCursor,
        category: apiCategory,
      });
      setProducts((prev) => [...prev, ...data.products]);
      setNextCursor(data.nextCursor);
    } catch (err) {
      const isNetwork = err.code === 'ERR_NETWORK' || !err.response;
      setError(
        isNetwork
          ? 'Cannot reach the API. Start the backend (npm start) or check VITE_API_URL.'
          : err.response?.data?.error || err.message || 'Failed to load more products'
      );
    } finally {
      setLoadingMore(false);
    }
  }, [apiCategory, nextCursor, loadingMore]);

  useEffect(() => {
    loadFirstPage();
  }, [loadFirstPage]);

  const paginationStatus = loading
    ? 'Loading...'
    : products.length === 0
      ? 'No products'
      : nextCursor
        ? 'More available'
        : 'End of list';

  return {
    products,
    nextCursor,
    loading,
    loadingMore,
    error,
    loadFirstPage,
    loadMore,
    paginationStatus,
  };
}
