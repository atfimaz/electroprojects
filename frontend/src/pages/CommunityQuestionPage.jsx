import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuthContext } from '../contexts/AuthContext';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import Breadcrumb from '../components/Breadcrumb';

export default function CommunityQuestionPage() {
  const { slug } = useParams();
  const { user } = useAuthContext();
  const queryClient = useQueryClient();
  const [answer, setAnswer] = useState('');

  const { data: question, isLoading, isError } = useQuery({
    queryKey: ['question', slug],
    queryFn: async () => {
      const { data } = await api.get(`/community/questions/${slug}`);
      return data.question;
    },
  });

  const handleAnswer = async (event) => {
    event.preventDefault();
    if (!user) {
      toast.error('Please sign in to answer.');
      return;
    }
    try {
      await api.post(`/community/questions/${question._id}/answers`, { body: answer });
      toast.success('Answer posted!');
      setAnswer('');
      queryClient.invalidateQueries({ queryKey: ['question', slug] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to post answer');
    }
  };

  if (isLoading) return <LoadingSpinner />;

  if (isError || !question) {
    return (
      <div className="text-center">
        <p className="text-slate-600">Question not found.</p>
        <Link to="/community" className="mt-4 inline-flex text-blue-600">Back to community</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Breadcrumb items={[{ label: 'Community', to: '/community' }, { label: question.title }]} />
      <SEO title={question.title} description={question.body?.slice(0, 150)} path={`/community/${slug}`} />
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">{question.title}</h1>
        <p className="mt-2 text-sm text-slate-500">By {question.author?.name || 'Anonymous'} • {question.views} views</p>
        <p className="mt-4 text-slate-600 dark:text-slate-400">{question.body}</p>
        {question.tags?.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {question.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs dark:bg-slate-800">{tag}</span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{question.answers?.length || 0} Answers</h2>
        {question.answers?.map((item) => (
          <div key={item._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800">
            <p className="text-sm font-medium text-slate-900 dark:text-white">{item.author?.name || 'User'}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.body}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleAnswer} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-semibold text-slate-900 dark:text-white">Your answer</h3>
        <textarea
          className="mt-4 min-h-28 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800"
          placeholder="Share your knowledge..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          required
        />
        <button type="submit" className="mt-4 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white">Post answer</button>
      </form>
    </div>
  );
}
