import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import api from '../services/api';
import { useAuthContext } from '../contexts/AuthContext';
import DashboardLayout from '../layouts/DashboardLayout';
import Modal from '../components/Modal';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import useSiteVisibility from '../hooks/useSiteVisibility';

const emptyPost = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  category: 'General',
  status: 'published',
  featured: false,
  readingTime: 5,
};

export default function DashboardBlogPage() {
  const { user } = useAuthContext();
  const isAdmin = user?.role === 'admin';
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyPost);
  const [togglingId, setTogglingId] = useState(null);
  const [pageVisibilitySaving, setPageVisibilitySaving] = useState(false);
  const { blogPageVisible } = useSiteVisibility();

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['blog', isAdmin ? 'all' : 'published'],
    queryFn: async () => {
      const { data } = await api.get(isAdmin ? '/blog/admin/all' : '/blog');
      return data.posts;
    },
  });

  const openCreate = () => {
    setEditing(null);
    setForm(emptyPost);
    setModalOpen(true);
  };

  const openEdit = (post) => {
    setEditing(post);
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      status: post.status,
      featured: post.featured,
      readingTime: post.readingTime,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (editing) {
        await api.put(`/blog/${editing._id}`, form);
        toast.success('Post updated');
      } else {
        const slug = form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        await api.post('/blog', { ...form, slug });
        toast.success('Post created');
      }
      setModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ['blog'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to save post');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete(`/blog/${id}`);
      toast.success('Post deleted');
      queryClient.invalidateQueries({ queryKey: ['blog'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to delete post');
    }
  };

  const toggleVisibility = async (post) => {
    const nextStatus = post.status === 'published' ? 'draft' : 'published';
    setTogglingId(post._id);
    try {
      await api.put(`/blog/${post._id}`, { status: nextStatus });
      toast.success(nextStatus === 'published' ? 'Post is now public' : 'Post hidden from public');
      queryClient.invalidateQueries({ queryKey: ['blog'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to change visibility');
    } finally {
      setTogglingId(null);
    }
  };

  const togglePageVisibility = async () => {
    setPageVisibilitySaving(true);
    try {
      await api.post('/site/settings', { key: 'blogPageVisible', value: !blogPageVisible });
      await queryClient.invalidateQueries({ queryKey: ['site-settings'] });
      toast.success(blogPageVisible ? 'Public blog page hidden' : 'Public blog page enabled');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to change page visibility');
    } finally {
      setPageVisibilitySaving(false);
    }
  };

  return (
    <DashboardLayout
      title='Blog posts'
      description={isAdmin ? 'Create, edit, and publish blog articles.' : 'Read the latest articles from MakerHub.'}
    >
      {isAdmin ? (
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <button
            type='button'
            onClick={togglePageVisibility}
            disabled={pageVisibilitySaving}
            aria-pressed={blogPageVisible}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition disabled:opacity-60 ${blogPageVisible ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700' : 'border-slate-300 bg-transparent text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'}`}
          >
            {pageVisibilitySaving ? <Loader2 className='h-4 w-4 animate-spin' /> : blogPageVisible ? <Eye className='h-4 w-4' /> : <EyeOff className='h-4 w-4' />}
            Public blog page: {blogPageVisible ? 'On' : 'Off'}
          </button>
          <button type='button' onClick={openCreate} className='rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white'>
            Add post
          </button>
        </div>
      ) : null}

      {isLoading ? (
        <LoadingSpinner />
      ) : posts.length === 0 ? (
        <EmptyState title='No posts found' description='Blog posts will appear here.' />
      ) : (
        <div className='space-y-4'>
          {posts.map((post) => (
            <div key={post._id} className='flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
              <div>
                <p className='text-sm text-slate-500'>{post.category} • {post.status}</p>
                <h3 className='mt-1 text-lg font-semibold text-slate-900 dark:text-white'>{post.title}</h3>
                <p className='mt-1 text-sm text-slate-600 dark:text-slate-400'>{post.excerpt}</p>
              </div>
              <div className='flex items-center gap-3'>
                <Link to={`/blog/${post.slug}`} className='rounded-full border border-slate-300 px-4 py-2 text-sm dark:border-slate-700'>View</Link>
                {isAdmin ? (
                  <>
                    <button
                      type='button'
                      onClick={() => toggleVisibility(post)}
                      disabled={togglingId === post._id}
                      aria-pressed={post.status === 'published'}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition disabled:opacity-60 ${post.status === 'published' ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm hover:bg-emerald-700' : 'border-slate-300 bg-transparent text-slate-600 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'}`}
                    >
                      {togglingId === post._id ? <Loader2 className='h-4 w-4 animate-spin' /> : post.status === 'published' ? <Eye className='h-4 w-4' /> : <EyeOff className='h-4 w-4' />}
                      {post.status === 'published' ? 'Public' : 'Hidden'}
                    </button>
                    <button type='button' onClick={() => openEdit(post)} className='rounded-full bg-slate-100 px-4 py-2 text-sm dark:bg-slate-800'>Edit</button>
                    <button type='button' onClick={() => handleDelete(post._id)} className='rounded-full bg-rose-100 px-4 py-2 text-sm text-rose-600'>Delete</button>
                  </>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} title={editing ? 'Edit post' : 'Create post'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <input className='w-full rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' placeholder='Title' value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input className='w-full rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' placeholder='Slug (optional)' value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          <input className='w-full rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' placeholder='Excerpt' value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
          <textarea className='min-h-32 w-full rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' placeholder='Content' value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required />
          <div className='grid gap-4 sm:grid-cols-2'>
            <input className='rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' placeholder='Category' value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            <select className='rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value='draft'>Draft</option>
              <option value='published'>Published</option>
              <option value='archived'>Archived</option>
            </select>
          </div>
          <button type='submit' className='w-full rounded-full bg-blue-600 px-5 py-3 font-semibold text-white'>Save post</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
