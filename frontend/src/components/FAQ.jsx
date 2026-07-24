import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQ({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className='space-y-3'>
      {items.map((item, index) => (
        <div key={item.question} className='overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'>
          <button onClick={() => setOpen(open === index ? -1 : index)} className='flex w-full items-center justify-between px-5 py-4 text-left'>
            <span className='font-medium text-slate-900 dark:text-white'>{item.question}</span>
            <ChevronDown className={`transition ${open === index ? 'rotate-180' : ''}`} />
          </button>
          {open === index && <p className='px-5 pb-5 text-sm text-slate-600 dark:text-slate-400'>{item.answer}</p>}
        </div>
      ))}
    </div>
  );
}
