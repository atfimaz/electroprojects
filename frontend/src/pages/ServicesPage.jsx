import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Cpu, DraftingCompass, Package2, Wrench, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import SectionTitle from '../components/SectionTitle';
import Breadcrumb from '../components/Breadcrumb';
import FAQ from '../components/FAQ';
import SEO from '../components/SEO';
import api from '../services/api';
import { useAuthContext } from '../contexts/AuthContext';

const services = [
  { title: 'Embedded Development', description: 'Firmware, device logic, and low-level engineering support.', icon: Cpu, price: '₹199' },
  { title: 'CAD & Design', description: 'Mechanical and product design for custom hardware concepts.', icon: DraftingCompass, price: '₹149' },
  { title: '3D Printing', description: 'Fast prototyping and small-batch production with quality control.', icon: Package2, price: '₹89' },
  { title: 'Prototype Support', description: 'End-to-end engineering consulting from concept to launch.', icon: Wrench, price: '₹249' },
];

const faqs = [
  { question: 'How fast can I get a quote?', answer: 'Most requests receive a response within one business day.' },
  { question: 'Do you support custom CAD files?', answer: 'Yes. We can work from STEP, STL, or reference images.' },
  { question: 'Can I request ongoing support?', answer: 'Absolutely. Many clients use our retainer-style consulting packages.' },
];

export default function ServicesPage() {
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    serviceType: 'Embedded Development',
    description: '',
    budget: 0,
    timeline: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!user) {
      toast.error('Please sign in to submit a service request.');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/requests/service-requests', form);
      if (data.success) {
        toast.success('Service inquiry submitted!');
        setForm({ serviceType: 'Embedded Development', description: '', budget: 0, timeline: '' });
        navigate('/dashboard/services');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to submit inquiry.');
    } finally {
      setLoading(false);
    }
  };

  const requestQuote = (serviceType) => {
    setForm((prev) => ({ ...prev, serviceType }));
    document.getElementById('service-inquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className='space-y-8'>
      <SEO title='Services' description='Custom engineering services including embedded development, CAD design, and prototyping.' path='/services' />
      <Breadcrumb items={[{ label: 'Services' }]} />
      <div className='rounded-[2rem] border border-slate-200 bg-gradient-to-br from-cyan-500/10 via-blue-600/10 to-white p-8 shadow-sm dark:border-slate-800 dark:from-cyan-900/20 dark:to-slate-900'>
        <p className='text-sm font-semibold uppercase tracking-[0.25em] text-cyan-500'>Services</p>
        <h1 className='mt-3 text-3xl font-semibold text-slate-900 dark:text-white'>Custom engineering services for teams and founders.</h1>
        <p className='mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400'>From embedded system development to 3D printing and prototyping, MakerHub makes collaboration simple.</p>
      </div>

      <SectionTitle eyebrow='Offerings' title='Specialized services for every stage of product delivery' description='Move quickly from concept to proof-of-concept with expert support.' />
      <div className='grid gap-6 md:grid-cols-2'>
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div key={service.title} className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900'>
              <div className='rounded-2xl bg-blue-100 p-3 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'>
                <Icon className='h-6 w-6' />
              </div>
              <h2 className='mt-4 text-xl font-semibold text-slate-900 dark:text-white'>{service.title}</h2>
              <p className='mt-3 text-slate-600 dark:text-slate-400'>{service.description}</p>
              <div className='mt-6 flex items-center justify-between'>
                <span className='text-lg font-semibold text-slate-900 dark:text-white'>{service.price}</span>
                <button type='button' onClick={() => requestQuote(service.title)} className='inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200'>
                  Request quote <ArrowRight className='h-4 w-4' />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div id='service-inquiry' className='grid gap-6 lg:grid-cols-[0.95fr_1.05fr]'>
        <form onSubmit={handleSubmit} className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
          <h3 className='text-xl font-semibold text-slate-900 dark:text-white'>Service inquiry</h3>
          <p className='mt-3 text-sm text-slate-600 dark:text-slate-400'>Share your requirements and our team will help scope the work and schedule delivery.</p>
          <div className='mt-6 space-y-3'>
            <select className='w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' value={form.serviceType} onChange={(e) => setForm({ ...form, serviceType: e.target.value })}>
              {services.map((s) => <option key={s.title}>{s.title}</option>)}
            </select>
            <textarea className='min-h-28 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Describe your requirement' value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            <input type='number' className='w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Budget (USD)' value={form.budget || ''} onChange={(e) => setForm({ ...form, budget: Number(e.target.value) })} />
            <input className='w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800' placeholder='Timeline (e.g. 2 weeks)' value={form.timeline} onChange={(e) => setForm({ ...form, timeline: e.target.value })} />
            <button type='submit' disabled={loading} className='w-full rounded-full bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-60'>
              {loading ? 'Sending...' : 'Send inquiry'}
            </button>
          </div>
        </form>
        <div className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
          <h3 className='text-xl font-semibold text-slate-900 dark:text-white'>Frequently asked questions</h3>
          <div className='mt-6'><FAQ items={faqs} /></div>
        </div>
      </div>
    </div>
  );
}
