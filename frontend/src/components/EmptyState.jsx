export default function EmptyState({ title, description, action }) {
  return (
    <div className='rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 p-10 text-center dark:border-slate-700 dark:bg-slate-900'>
      <h3 className='text-lg font-semibold text-slate-900 dark:text-white'>{title}</h3>
      <p className='mt-3 text-sm text-slate-600 dark:text-slate-400'>{description}</p>
      {action ? <div className='mt-6'>{action}</div> : null}
    </div>
  );
}
