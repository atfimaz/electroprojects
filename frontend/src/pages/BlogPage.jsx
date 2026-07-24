import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import SectionTitle from '../components/SectionTitle';
import BlogCard from '../components/BlogCard';
import Breadcrumb from '../components/Breadcrumb';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { Search } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import api from '../services/api';
import SEO from '../components/SEO';
import useSiteVisibility from '../hooks/useSiteVisibility';

export default function BlogPage() {
  const [search, setSearch] = useState('');
  const { blogPageVisible, isLoading: visibilityLoading } = useSiteVisibility();

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['blog', search],
    enabled: !visibilityLoading && blogPageVisible,
    queryFn: async () => {
      const params = {};
      if (search) params.search = search;
      const { data } = await api.get('/blog', { params });
      return data.posts;
    },
  });

  if (visibilityLoading) return <LoadingSpinner />;
  if (!blogPageVisible) return <Navigate to='/not-found' replace />;

  return (
    <div className='space-y-10'>
      <SEO title='Blog' description='Engineering insights, tutorials, and product updates from MakerHub.' path='/blog' />
      <Breadcrumb items={[{ label: 'Blog' }]} />
      <SectionTitle eyebrow='Blog' title='Latest insights from the MakerHub community' description='Engineering notes, tutorials, product updates, and case studies.' centered />
      <div className='rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
        <label className='flex items-center gap-3 rounded-full border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'>
          <Search className='h-4 w-4' />
          <input
            className='w-full bg-transparent outline-none'
            placeholder='Search articles'
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </div>
      {isLoading ? (
        <LoadingSpinner />
      ) : posts.length === 0 ? (
        <EmptyState title='No articles found' description='Try a different search term.' />
      ) : (
        <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
          {posts.map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
