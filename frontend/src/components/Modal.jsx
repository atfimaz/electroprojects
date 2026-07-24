export default function Modal({ open, title, children, onClose }) {
  if (!open) return null;

  return (
    <div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4'>
      <div className='flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-900'>
        <div className='flex shrink-0 items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800'>
          <h3 className='text-xl font-semibold text-slate-900 dark:text-white'>{title}</h3>
          <button type='button' onClick={onClose} className='text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'>
            Close
          </button>
        </div>
        <div className='overflow-y-auto px-6 py-4'>{children}</div>
      </div>
    </div>
  );
}
