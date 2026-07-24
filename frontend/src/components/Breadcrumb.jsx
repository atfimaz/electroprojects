import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className='flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400'>
      <Link to='/' className='font-medium text-blue-600'>Home</Link>
      {items.map((item, index) => (
        <div key={item.label} className='flex items-center gap-2'>
          <ChevronRight className='h-4 w-4' />
          {item.to ? (
            <Link to={item.to} className='transition hover:text-slate-800 dark:hover:text-white'>
              {item.label}
            </Link>
          ) : (
            <span className='text-slate-700 dark:text-slate-200'>{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
