import { Star } from 'lucide-react';

export default function Rating({ value = 0, count = 0 }) {
  return (
    <div className='flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300'>
      <div className='flex items-center gap-1 text-amber-500'>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className={`h-4 w-4 ${index < Math.round(value) ? 'fill-current' : 'text-slate-300 dark:text-slate-600'}`} />
        ))}
      </div>
      <span>{value.toFixed(1)}</span>
      {count > 0 && <span className='text-slate-400'>({count})</span>}
    </div>
  );
}
