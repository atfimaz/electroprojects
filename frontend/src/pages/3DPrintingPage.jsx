import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SectionTitle from '../components/SectionTitle';
import Breadcrumb from '../components/Breadcrumb';
import FAQ from '../components/FAQ';
import SEO from '../components/SEO';
import { UploadCloud, Boxes, Ruler, Sparkles, CheckCircle2 } from 'lucide-react';
import api from '../services/api';
import { useAuthContext } from '../contexts/AuthContext';

const faqs = [
  { question: 'Which file formats are supported?', answer: 'We accept STL, OBJ, and 3MF files for most jobs.' },
  { question: 'Can I get a preview before printing?', answer: 'Yes. Our team can review the mesh and provide a print feasibility note.' },
  { question: 'Do you offer express production?', answer: 'Express turnaround is available for eligible jobs and quantities.' },
];

export default function ThreeDPrintingPage() {
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '',
    material: '',
    color: '',
    quantity: 1,
    layerHeight: 0.2,
    infill: 20,
    notes: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!user) {
      toast.error('Please sign in to submit a print request.');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/requests/print-requests', form);
      if (data.success) {
        toast.success('Print request submitted!');
        setForm({ title: '', material: '', color: '', quantity: 1, layerHeight: 0.2, infill: 20, notes: '' });
        navigate('/dashboard/services');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to submit request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='space-y-10'>
      <SEO title='3D Printing' description='Upload your model and get a quote for engineering-grade 3D printing.' path='/3d-printing' />
      <Breadcrumb items={[{ label: '3D Printing' }]} />
      <SectionTitle eyebrow='3D Printing' title='Upload your model and get a quote' description='Fast engineering-grade printing for prototypes, fixtures, and production-ready parts.' centered />
      <div className='grid gap-6 lg:grid-cols-[1.2fr_0.8fr]'>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className='rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
          <div className='flex items-center gap-3 text-cyan-600'>
            <UploadCloud size={20} />
            <h3 className='text-xl font-semibold text-slate-900 dark:text-white'>Upload model files</h3>
          </div>
          <div className='mt-6 rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-600 dark:border-slate-700 dark:text-slate-400'>
            Drag and drop STL, OBJ, or 3MF files here
          </div>
          <div className='mt-6 grid gap-4 sm:grid-cols-3'>
            <div className='rounded-2xl bg-slate-50 p-4 dark:bg-slate-800'>
              <Boxes className='text-blue-600' />
              <p className='mt-2 text-sm'>Materials</p>
            </div>
            <div className='rounded-2xl bg-slate-50 p-4 dark:bg-slate-800'>
              <Ruler className='text-blue-600' />
              <p className='mt-2 text-sm'>Layer height</p>
            </div>
            <div className='rounded-2xl bg-slate-50 p-4 dark:bg-slate-800'>
              <Sparkles className='text-blue-600' />
              <p className='mt-2 text-sm'>Infill options</p>
            </div>
          </div>
        </motion.div>
        <div className='space-y-6'>
          <form onSubmit={handleSubmit} className='rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
            <h3 className='text-xl font-semibold text-slate-900 dark:text-white'>Request a quote</h3>
            <div className='mt-6 space-y-4'>
              <input className='w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Project title' value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
              <input className='w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Material' value={form.material} onChange={(e) => setForm({ ...form, material: e.target.value })} required />
              <input className='w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Color' value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
              <input type='number' min='1' className='w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Quantity' value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} required />
              <textarea className='min-h-24 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Notes (dimensions, finish, etc.)' value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
              <button type='submit' disabled={loading} className='w-full rounded-full bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-60'>
                {loading ? 'Submitting...' : 'Request quote'}
              </button>
            </div>
          </form>
          <div className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
            <div className='flex items-center gap-2 text-emerald-600'>
              <CheckCircle2 className='h-5 w-5' />
              <h3 className='font-semibold text-slate-900 dark:text-white'>Print tracking and updates</h3>
            </div>
            <p className='mt-3 text-sm text-slate-600 dark:text-slate-400'>Track your printing job, receive milestone updates, and access invoices and delivery notes in one place.</p>
          </div>
        </div>
      </div>
      <div className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
        <h3 className='text-xl font-semibold text-slate-900 dark:text-white'>Frequently asked questions</h3>
        <div className='mt-6'><FAQ items={faqs} /></div>
      </div>
    </div>
  );
}
