import { useParams, Link, Navigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Clock3 } from 'lucide-react';
import api from '../services/api';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import Breadcrumb from '../components/Breadcrumb';
import useSiteVisibility from '../hooks/useSiteVisibility';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const { blogPageVisible, isLoading: visibilityLoading } = useSiteVisibility();

  const { data: post, isLoading, isError } = useQuery({
    queryKey: ['blog', slug],
    enabled: !visibilityLoading && blogPageVisible,
    queryFn: async () => {
      const { data } = await api.get(`/blog/${slug}`);
      return data.post;
    },
  });

  if (visibilityLoading) return <LoadingSpinner />;
  if (!blogPageVisible) return <Navigate to='/not-found' replace />;
  if (isLoading) return <LoadingSpinner />;

  if (isError || !post) {
    return (
      <div className="text-center">
        <p className="text-slate-600 dark:text-slate-400">Post not found.</p>
        <Link to="/blog" className="mt-4 inline-flex text-blue-600">Back to blog</Link>
      </div>
    );
  }

  return (
    <article className="space-y-8">
      <Breadcrumb items={[{ label: 'Blog', to: '/blog' }, { label: post.title }]} />
      <SEO title={post.title} description={post.excerpt || post.seoDescription} />
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-blue-600">
        <ArrowLeft className="h-4 w-4" /> Back to blog
      </Link>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Clock3 className="h-4 w-4" />
          <span>{post.readingTime || 5} min read</span>
          {post.category ? <span>• {post.category}</span> : null}
        </div>
        <h1 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">{post.title}</h1>
        {post.excerpt ? <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">{post.excerpt}</p> : null}
        <div className="prose prose-slate mt-8 max-w-none dark:prose-invert">
          {post.content.split('\n').map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="mb-4 text-slate-700 dark:text-slate-300">{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
