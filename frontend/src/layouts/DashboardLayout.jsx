import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout({ title, description, children, eyebrow }) {
  return (
    <div className='min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.12),_transparent_35%),linear-gradient(160deg,_#f8fafc_0%,_#eef2ff_55%,_#f8fafc_100%)] text-slate-900 transition-colors duration-300 dark:bg-[radial-gradient(circle_at_top_left,_rgba(6,182,212,0.14),_transparent_35%),linear-gradient(160deg,_#020617_0%,_#0f172a_55%,_#020617_100%)] dark:text-slate-100'>
      <div className='border-b border-slate-200/80 bg-white/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70'>
        <div className='mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8'>
          <Link to='/' className='inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'>
            <ArrowLeft className='h-4 w-4' />
            Back to store
          </Link>
          <Link to='/' className='text-sm font-semibold tracking-tight text-slate-900 dark:text-white'>
            ElectroProject
          </Link>
        </div>
      </div>

      <div className='mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:py-8 lg:px-8'>
        <Sidebar />
        <div className='min-w-0 flex-1 space-y-6'>
          {(title || description) ? (
            <div className='rounded-[1.75rem] border border-slate-200 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90'>
              {eyebrow ? (
                <p className='text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-400'>{eyebrow}</p>
              ) : null}
              {title ? (
                <h1 className={`${eyebrow ? 'mt-3' : ''} text-3xl font-semibold tracking-tight text-slate-900 dark:text-white`}>
                  {title}
                </h1>
              ) : null}
              {description ? <p className='mt-3 max-w-2xl text-slate-600 dark:text-slate-400'>{description}</p> : null}
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </div>
  );
}
