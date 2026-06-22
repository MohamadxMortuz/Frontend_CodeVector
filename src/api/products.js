import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({ baseURL });

export async function fetchProducts({ limit = 20, cursor, category } = {}) {
  const params = { limit };

  if (cursor) params.cursor = cursor;
  if (category) params.category = category;

  const { data } = await api.get('/products', { params });
  return data;
}

export const CATEGORIES = [
  'All',
  'Electronics',
  'Clothing',
  'Home & Kitchen',
  'Sports',
  'Books',
  'Beauty',
  'Toys',
  'Automotive',
  'Garden',
  'Health',
];
