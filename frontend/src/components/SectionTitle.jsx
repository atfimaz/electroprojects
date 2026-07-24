export default function SectionTitle({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className='text-sm font-semibold uppercase tracking-[0.25em] text-cyan-500'>{eyebrow}</p>
      <h2 className='mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl'>{title}</h2>
      <p className='mt-4 text-lg text-slate-600 dark:text-slate-400'>{description}</p>
    </div>
  );
}
