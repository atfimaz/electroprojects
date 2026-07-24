import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuthContext } from '../contexts/AuthContext';
import SectionTitle from '../components/SectionTitle';
import Breadcrumb from '../components/Breadcrumb';
import LoadingSpinner from '../components/LoadingSpinner';
import SEO from '../components/SEO';

export default function CommunityPage() {
  const { user } = useAuthContext();
  const [questionForm, setQuestionForm] = useState({ title: '', body: '', tags: '' });
  const [showcaseForm, setShowcaseForm] = useState({ title: '', description: '' });
  const [showForm, setShowForm] = useState(false);
  const [showShowcase, setShowShowcase] = useState(false);

  const { data: questions = [], isLoading: questionsLoading, refetch } = useQuery({
    queryKey: ['community', 'questions'],
    queryFn: async () => {
      const { data } = await api.get('/community/questions');
      return data.questions;
    },
  });

  const { data: showcases = [], isLoading: showcasesLoading, refetch: refetchShowcases } = useQuery({
    queryKey: ['community', 'showcases'],
    queryFn: async () => {
      const { data } = await api.get('/community/showcases');
      return data.showcases;
    },
  });

  const handleSubmitQuestion = async (event) => {
    event.preventDefault();
    if (!user) {
      toast.error('Please sign in to post a question.');
      return;
    }
    try {
      await api.post('/community/questions', {
        title: questionForm.title,
        body: questionForm.body,
        tags: questionForm.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
      });
      toast.success('Question posted!');
      setQuestionForm({ title: '', body: '', tags: '' });
      setShowForm(false);
      refetch();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to post question.');
    }
  };

  const handleSubmitShowcase = async (event) => {
    event.preventDefault();
    if (!user) {
      toast.error('Please sign in to submit a showcase.');
      return;
    }
    try {
      await api.post('/community/showcases', showcaseForm);
      toast.success('Showcase submitted!');
      setShowcaseForm({ title: '', description: '' });
      setShowShowcase(false);
      refetchShowcases();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to submit showcase.');
    }
  };

  return (
    <div className='space-y-8'>
      <SEO title='Community' description='Ask questions, share projects, and connect with the MakerHub engineering community.' path='/community' />
      <Breadcrumb items={[{ label: 'Community' }]} />
      <SectionTitle eyebrow='Community' title='Ask, answer, and showcase your projects' description='Join the MakerHub community for engineering discussions and peer support.' centered />

      <div className='flex flex-wrap justify-end gap-3'>
        <button type='button' onClick={() => setShowForm(!showForm)} className='rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white'>
          {showForm ? 'Cancel' : 'Ask a question'}
        </button>
        <button type='button' onClick={() => setShowShowcase(!showShowcase)} className='rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold dark:border-slate-700'>
          {showShowcase ? 'Cancel' : 'Submit showcase'}
        </button>
      </div>

      {showForm ? (
        <form onSubmit={handleSubmitQuestion} className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
          <input className='mb-4 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Question title' value={questionForm.title} onChange={(e) => setQuestionForm({ ...questionForm, title: e.target.value })} required />
          <textarea className='mb-4 min-h-32 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Describe your question' value={questionForm.body} onChange={(e) => setQuestionForm({ ...questionForm, body: e.target.value })} required />
          <input className='mb-4 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Tags (comma separated)' value={questionForm.tags} onChange={(e) => setQuestionForm({ ...questionForm, tags: e.target.value })} />
          <button type='submit' className='rounded-full bg-cyan-600 px-5 py-3 font-semibold text-white'>Post question</button>
        </form>
      ) : null}

      {showShowcase ? (
        <form onSubmit={handleSubmitShowcase} className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
          <input className='mb-4 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Project title' value={showcaseForm.title} onChange={(e) => setShowcaseForm({ ...showcaseForm, title: e.target.value })} required />
          <textarea className='mb-4 min-h-32 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Describe your project' value={showcaseForm.description} onChange={(e) => setShowcaseForm({ ...showcaseForm, description: e.target.value })} required />
          <button type='submit' className='rounded-full bg-cyan-600 px-5 py-3 font-semibold text-white'>Submit showcase</button>
        </form>
      ) : null}

      <div className='grid gap-6 lg:grid-cols-2'>
        <div className='space-y-4'>
          <h2 className='text-xl font-semibold text-slate-900 dark:text-white'>Recent questions</h2>
          {questionsLoading ? <LoadingSpinner /> : questions.length === 0 ? (
            <p className='text-sm text-slate-600 dark:text-slate-400'>No questions yet.</p>
          ) : (
            questions.slice(0, 8).map((question) => (
              <Link key={question._id} to={`/community/${question.slug}`} className='block rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900'>
                <h3 className='font-semibold text-slate-900 dark:text-white'>{question.title}</h3>
                <p className='mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2'>{question.body}</p>
                <p className='mt-3 text-xs text-slate-500'>{question.answers?.length || 0} answers</p>
              </Link>
            ))
          )}
        </div>

        <div className='space-y-4'>
          <h2 className='text-xl font-semibold text-slate-900 dark:text-white'>Project showcase</h2>
          {showcasesLoading ? <LoadingSpinner /> : showcases.length === 0 ? (
            <p className='text-sm text-slate-600 dark:text-slate-400'>No showcases yet.</p>
          ) : (
            showcases.slice(0, 8).map((showcase) => (
              <div key={showcase._id} className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
                <h3 className='font-semibold text-slate-900 dark:text-white'>{showcase.title}</h3>
                <p className='mt-2 text-sm text-slate-600 dark:text-slate-400'>{showcase.description}</p>
                <p className='mt-3 text-xs text-slate-500'>By {showcase.author?.name || 'Anonymous'}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
