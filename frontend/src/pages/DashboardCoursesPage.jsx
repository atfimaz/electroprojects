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

const emptyCourse = {
  title: '',
  slug: '',
  description: '',
  category: 'Engineering',
  difficulty: 'Beginner',
  price: 0,
  durationHours: 0,
  status: 'published',
  featured: false,
};

export default function DashboardCoursesPage() {
  const { user } = useAuthContext();
  const queryClient = useQueryClient();
  const isAdmin = user?.role === 'admin';
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyCourse);
  const [togglingId, setTogglingId] = useState(null);
  const [pageVisibilitySaving, setPageVisibilitySaving] = useState(false);
  const { coursesPageVisible } = useSiteVisibility();

  const { data: courses = [], isLoading } = useQuery({
    queryKey: ['courses', isAdmin ? 'all' : 'published'],
    queryFn: async () => {
      const { data } = await api.get(isAdmin ? '/learning/admin/all' : '/learning');
      return data.courses;
    },
  });

  const openCreate = () => {
    setEditing(null);
    setForm(emptyCourse);
    setModalOpen(true);
  };

  const openEdit = (course) => {
    setEditing(course);
    setForm({
      title: course.title,
      slug: course.slug,
      description: course.description,
      category: course.category,
      difficulty: course.difficulty,
      price: course.price,
      durationHours: course.durationHours,
      status: course.status,
      featured: course.featured,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (editing) {
        await api.put(`/learning/${editing._id}`, form);
        toast.success('Course updated');
      } else {
        const slug = form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        await api.post('/learning', { ...form, slug });
        toast.success('Course created');
      }
      setModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to save course');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await api.delete(`/learning/${id}`);
      toast.success('Course deleted');
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to delete course');
    }
  };

  const toggleVisibility = async (course) => {
    const nextStatus = course.status === 'published' ? 'draft' : 'published';
    setTogglingId(course._id);
    try {
      await api.put(`/learning/${course._id}`, { status: nextStatus });
      toast.success(nextStatus === 'published' ? 'Course is now public' : 'Course hidden from public');
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to change visibility');
    } finally {
      setTogglingId(null);
    }
  };

  const togglePageVisibility = async () => {
    setPageVisibilitySaving(true);
    try {
      await api.post('/site/settings', { key: 'coursesPageVisible', value: !coursesPageVisible });
      await queryClient.invalidateQueries({ queryKey: ['site-settings'] });
      toast.success(coursesPageVisible ? 'Public courses page hidden' : 'Public courses page enabled');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to change page visibility');
    } finally {
      setPageVisibilitySaving(false);
    }
  };

  return (
    <DashboardLayout
      title={isAdmin ? 'Manage courses' : 'My courses'}
      description={isAdmin ? 'Create, edit, and publish learning courses.' : 'Browse and continue your enrolled courses.'}
    >
      {isAdmin ? (
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <button
            type='button'
            onClick={togglePageVisibility}
            disabled={pageVisibilitySaving}
            aria-pressed={coursesPageVisible}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition disabled:opacity-60 ${coursesPageVisible ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700' : 'border-slate-300 bg-transparent text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'}`}
          >
            {pageVisibilitySaving ? <Loader2 className='h-4 w-4 animate-spin' /> : coursesPageVisible ? <Eye className='h-4 w-4' /> : <EyeOff className='h-4 w-4' />}
            Public courses page: {coursesPageVisible ? 'On' : 'Off'}
          </button>
          <button type='button' onClick={openCreate} className='rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white'>
            Add course
          </button>
        </div>
      ) : null}

      {isLoading ? (
        <LoadingSpinner />
      ) : courses.length === 0 ? (
        <EmptyState title='No courses found' description='Courses will appear here once available.' />
      ) : (
        <div className='space-y-4'>
          {courses.map((course) => (
            <div key={course._id} className='flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
              <div>
                <p className='text-sm text-slate-500'>{course.difficulty} • {course.status}</p>
                <h3 className='mt-1 text-lg font-semibold text-slate-900 dark:text-white'>{course.title}</h3>
                <p className='mt-1 text-sm text-slate-600 dark:text-slate-400'>{course.description}</p>
              </div>
              <div className='flex items-center gap-3'>
                <span className='font-semibold text-slate-900 dark:text-white'>${course.price}</span>
                <Link to={`/learning/${course.slug}`} className='rounded-full border border-slate-300 px-4 py-2 text-sm dark:border-slate-700'>View</Link>
                {isAdmin ? (
                  <>
                    <button
                      type='button'
                      onClick={() => toggleVisibility(course)}
                      disabled={togglingId === course._id}
                      aria-pressed={course.status === 'published'}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition disabled:opacity-60 ${course.status === 'published' ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm hover:bg-emerald-700' : 'border-slate-300 bg-transparent text-slate-600 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'}`}
                    >
                      {togglingId === course._id ? <Loader2 className='h-4 w-4 animate-spin' /> : course.status === 'published' ? <Eye className='h-4 w-4' /> : <EyeOff className='h-4 w-4' />}
                      {course.status === 'published' ? 'Public' : 'Hidden'}
                    </button>
                    <button type='button' onClick={() => openEdit(course)} className='rounded-full bg-slate-100 px-4 py-2 text-sm dark:bg-slate-800'>Edit</button>
                    <button type='button' onClick={() => handleDelete(course._id)} className='rounded-full bg-rose-100 px-4 py-2 text-sm text-rose-600'>Delete</button>
                  </>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} title={editing ? 'Edit course' : 'Create course'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <input className='w-full rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' placeholder='Title' value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input className='w-full rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' placeholder='Slug (optional)' value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          <textarea className='min-h-24 w-full rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' placeholder='Description' value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <div className='grid gap-4 sm:grid-cols-2'>
            <select className='rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
            <select className='rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value='draft'>Draft</option>
              <option value='published'>Published</option>
              <option value='archived'>Archived</option>
            </select>
          </div>
          <div className='grid gap-4 sm:grid-cols-2'>
            <input type='number' className='rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' placeholder='Price' value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
            <input type='number' className='rounded-2xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800' placeholder='Duration (hours)' value={form.durationHours} onChange={(e) => setForm({ ...form, durationHours: Number(e.target.value) })} />
          </div>
          <button type='submit' className='w-full rounded-full bg-blue-600 px-5 py-3 font-semibold text-white'>Save course</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
