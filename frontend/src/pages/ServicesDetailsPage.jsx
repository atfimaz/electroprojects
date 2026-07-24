import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SectionTitle from '../components/SectionTitle';
import api from '../services/api';
import { useAuthContext } from '../contexts/AuthContext';

const serviceMap = {
  'embedded-development': { title: 'Embedded Development', type: 'Embedded Development' },
  'cad-design': { title: 'CAD & Design', type: 'CAD & Design' },
  '3d-printing': { title: '3D Printing', type: '3D Printing' },
  'prototype-support': { title: 'Prototype Support', type: 'Prototype Support' },
};

export default function ServicesDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const service = serviceMap[slug] || { title: 'Custom Engineering', type: 'Prototype Support' };
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ description: '', timeline: '', budget: 0 });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!user) {
      toast.error('Please sign in to submit a service request.');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/requests/service-requests', {
        serviceType: service.type,
        description: form.description,
        timeline: form.timeline,
        budget: form.budget,
      });
      if (data.success) {
        toast.success('Inquiry submitted!');
        navigate('/dashboard/services');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to submit inquiry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='space-y-8'>
      <SectionTitle eyebrow='Services' title={service.title} description='From firmware to team augmentation, we support complex engineering builds.' centered />
      <div className='grid gap-6 lg:grid-cols-[1.1fr_0.9fr]'>
        <div className='rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
          <h3 className='text-xl font-semibold text-slate-900 dark:text-white'>Service overview</h3>
          <p className='mt-3 text-sm text-slate-600 dark:text-slate-400'>We help teams build reliable prototypes, firmware, automation, and IoT systems with ship-ready architecture.</p>
        </div>
        <form onSubmit={handleSubmit} className='rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
          <h3 className='text-xl font-semibold text-slate-900 dark:text-white'>Request a quote</h3>
          <div className='mt-6 space-y-4'>
            <textarea className='min-h-28 w-full rounded-2xl border border-slate-300 px-4 py-3' placeholder='Project scope' value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            <input className='w-full rounded-2xl border border-slate-300 px-4 py-3' placeholder='Timeline' value={form.timeline} onChange={(e) => setForm({ ...form, timeline: e.target.value })} />
            <input type='number' className='w-full rounded-2xl border border-slate-300 px-4 py-3' placeholder='Budget (USD)' value={form.budget || ''} onChange={(e) => setForm({ ...form, budget: Number(e.target.value) })} />
            <button type='submit' disabled={loading} className='w-full rounded-full bg-cyan-600 px-5 py-3 font-semibold text-white disabled:opacity-60'>
              {loading ? 'Sending...' : 'Send inquiry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
