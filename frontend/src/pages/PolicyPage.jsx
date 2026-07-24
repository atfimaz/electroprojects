import SEO from '../components/SEO';

export default function PolicyPage({ title, content }) {
  return (
    <div className='mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
      <SEO title={title} description='MakerHub policy and service information.' />
      <h1 className='text-3xl font-semibold text-slate-900 dark:text-white'>{title}</h1>
      <div className='mt-6 space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-400'>
        {content.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </div>
  );
}
