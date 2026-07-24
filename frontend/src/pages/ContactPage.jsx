import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from '../services/api';
import SEO from '../components/SEO';
import { contactSchema } from '../utils/validation';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (form) => {
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.errors[0]?.message || 'Invalid form');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/site/contact', parsed.data);
      if (data.success) {
        toast.success('Message sent successfully!');
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to send message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <SEO title="Contact" description="Connect with the MakerHub team for product, service, and education support." path="/contact" />
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-400">Contact</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Connect with the MakerHub team.</h1>
        <p className="mt-4 text-slate-400">Questions about products, services, or education? Reach out and we will help you get started.</p>
      </div>
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none" placeholder="Your name" {...register('name')} />
          <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none" placeholder="Email address" type="email" {...register('email')} />
          <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none" placeholder="Subject" {...register('subject')} />
          <textarea className="min-h-32 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none" placeholder="How can we help?" {...register('message')} />
          <button type="submit" disabled={loading} className="rounded-full bg-brand-500 px-5 py-3 font-semibold text-white disabled:opacity-60">
            {loading ? 'Sending...' : 'Send message'}
          </button>
        </form>
      </div>
    </div>
  );
}
