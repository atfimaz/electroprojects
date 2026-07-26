import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const slug = product.slug || product.id;
  const category = product.category?.name || product.category;
  const rating = product.rating || 0;

  return (
    <article className='group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900'>
      <div className='aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 p-6 dark:from-slate-800 dark:to-slate-700'>
        <div className='flex h-full items-end justify-between rounded-2xl border border-white/60 bg-white/70 p-4 backdrop-blur dark:border-slate-700 dark:bg-slate-800/70'>
          <div>
            <p className='text-sm font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400'>{category}</p>
            <p className='mt-2 text-xl font-semibold text-slate-900 dark:text-white'>{product.name || product.title}</p>
          </div>
          <span className='rounded-full bg-blue-600 px-3 py-1 text-sm font-medium text-white'>₹{product.price}</span>
        </div>
      </div>
      <div className='p-6'>
        <div className='flex items-center justify-between text-sm text-slate-500 dark:text-slate-400'>
          <span>{category}</span>
          {rating > 0 ? (
            <span className='inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-1 text-amber-600 dark:text-amber-300'>
              <Star className='h-3.5 w-3.5' /> {rating}
            </span>
          ) : null}
        </div>
        <h3 className='mt-3 text-xl font-semibold text-slate-900 dark:text-white'>{product.name || product.title}</h3>
        <p className='mt-2 text-sm text-slate-600 dark:text-slate-400'>{product.description || product.shortDescription}</p>
        <div className='mt-5 flex items-center justify-between'>
          <div>
            <p className='text-lg font-semibold text-slate-900 dark:text-white'>₹{product.price}</p>
            <p className='text-sm text-emerald-500'>In stock</p>
          </div>
          <Link to={`/product/${slug}`} className='inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700'>
            View <ArrowRight className='h-4 w-4' />
          </Link>
        </div>
      </div>
    </article>
  );
}
