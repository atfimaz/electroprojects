export default function SkeletonLoader({ rows = 3 }) {
  return (
    <div className='space-y-4'>
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className='animate-pulse rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900'>
          <div className='h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-700' />
          <div className='mt-4 h-4 w-full rounded bg-slate-200 dark:bg-slate-700' />
          <div className='mt-2 h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-700' />
        </div>
      ))}
    </div>
  );
}
