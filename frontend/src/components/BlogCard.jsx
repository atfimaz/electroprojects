import { ArrowRight, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BlogCard({ post }) {
  const readTime = post.readingTime || post.readTime || 5;
  const slug = post.slug || post.title?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className='overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900'>
      <div className='aspect-[16/9] bg-gradient-to-br from-blue-500 to-cyan-400' />
      <div className='p-6'>
        <div className='flex items-center gap-2 text-sm text-slate-500'>
          <Clock3 size={16} />
          <span>{readTime} min read</span>
        </div>
        <h3 className='mt-4 text-xl font-semibold text-slate-900 dark:text-white'>{post.title}</h3>
        <p className='mt-3 text-sm text-slate-600 dark:text-slate-400'>{post.excerpt}</p>
        <Link to={`/blog/${slug}`} className='mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600'>Read more <ArrowRight size={16} /></Link>
      </div>
    </div>
  );
}
