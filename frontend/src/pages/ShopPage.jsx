import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, SlidersHorizontal } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import SectionTitle from '../components/SectionTitle';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import SEO from '../components/SEO';

export default function ShopPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products', search, category],
    queryFn: async () => {
      const params = {};
      if (search) params.search = search;
      if (category) params.category = category;
      const { data } = await api.get('/products', { params });
      return data.products;
    },
  });

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await api.get('/products/categories');
      return data.categories;
    },
  });

  return (
    <div className='space-y-8'>
      <SEO title='Shop' description='Browse engineering components, development boards, sensors, and DIY kits.' path='/shop' />
      <div className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
        <div className='flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
          <div>
            <p className='text-sm font-semibold uppercase tracking-[0.25em] text-cyan-500'>Shop</p>
            <h1 className='mt-2 text-3xl font-semibold text-slate-900 dark:text-white'>Engineering components and kits</h1>
          </div>
          <div className='flex flex-col gap-3 sm:flex-row'>
            <label className='flex items-center gap-3 rounded-full border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'>
              <Search className='h-4 w-4' />
              <input
                className='bg-transparent outline-none'
                placeholder='Search products'
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <select
              className='rounded-full border border-slate-300 px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value=''>All categories</option>
              {categories.map((cat) => (
                <option key={cat._id || cat.name} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <SectionTitle eyebrow='Catalog' title='Browse by category, price, and availability' description='Filter fast, compare features, and add favorites to your wishlist.' />

      {isLoading ? (
        <LoadingSpinner />
      ) : products.length === 0 ? (
        <EmptyState title='No products found' description='Try adjusting your search or filters.' />
      ) : (
        <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-4'>
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
