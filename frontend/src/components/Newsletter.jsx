import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const { data } = await api.post('/site/newsletter', { email });
      if (data.success) {
        toast.success('Subscribed successfully!');
        setEmail('');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to subscribe.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='rounded-[2rem] border border-slate-200 bg-gradient-to-br from-blue-600 to-cyan-500 p-8 text-white shadow-xl dark:border-slate-800'>
      <div className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
        <div className='max-w-xl'>
          <p className='text-sm font-semibold uppercase tracking-[0.2em] text-cyan-100'>Stay ahead</p>
          <h3 className='mt-3 text-3xl font-semibold'>Get product drops, tutorials, and engineering insights.</h3>
        </div>
        <form onSubmit={handleSubmit} className='flex w-full max-w-md flex-col gap-3 sm:flex-row'>
          <input
            className='w-full rounded-full border border-white/40 bg-white/20 px-4 py-3 text-white placeholder:text-cyan-50 outline-none'
            placeholder='Enter your email'
            type='email'
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <button
            type='submit'
            disabled={loading}
            className='rounded-full bg-white px-5 py-3 font-semibold text-blue-700 disabled:opacity-60'
          >
            {loading ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
      </div>
    </div>
  );
}
