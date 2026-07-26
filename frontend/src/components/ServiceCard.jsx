import { ArrowRight, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ServiceCard({ service }) {
  return (
    <div className='rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900'>
      <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-300'>
        <Wrench size={20} />
      </div>
      <h3 className='mt-5 text-xl font-semibold text-slate-900 dark:text-white'>{service.title}</h3>
      <p className='mt-3 text-sm text-slate-600 dark:text-slate-400'>{service.description}</p>
      <div className='mt-6 flex items-center justify-between'>
        <span className='text-sm font-semibold text-slate-700 dark:text-slate-200'>Starts at ₹{service.price}</span>
        <Link to='/services' className='inline-flex items-center gap-2 text-sm font-semibold text-blue-600'>Request <ArrowRight size={16} /></Link>
      </div>
    </div>
  );
}
