import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Link to='/shop' className='flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900'>
      <div>
        <h3 className='text-lg font-semibold text-slate-900 dark:text-white'>{category.name}</h3>
        <p className='mt-1 text-sm text-slate-600 dark:text-slate-400'>{category.description}</p>
      </div>
      <ArrowRight size={18} className='text-blue-600' />
    </Link>
  );
}
