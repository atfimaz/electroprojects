import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuthContext } from '../contexts/AuthContext';
import DashboardLayout from '../layouts/DashboardLayout';

export default function DashboardSettingsPage() {
  const { user, setUser } = useAuthContext();
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || '', email: user.email || '', phone: user.phone || '' });
    }
  }, [user]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put('/users/profile', { name: form.name, phone: form.phone });
      if (data.success) {
        setUser(data.user);
        toast.success('Profile updated');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout title='Settings' description='Update your profile and account preferences.'>
      <form onSubmit={handleSubmit} className='max-w-xl space-y-4 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
        <div>
          <label className='text-sm text-slate-500'>Full name</label>
          <input
            className='mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800'
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <div>
          <label className='text-sm text-slate-500'>Email</label>
          <input
            className='mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-500 outline-none dark:border-slate-700 dark:bg-slate-800'
            value={form.email}
            disabled
          />
        </div>
        <div>
          <label className='text-sm text-slate-500'>Phone</label>
          <input
            className='mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-800'
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder='+1 555 000 0000'
          />
        </div>
        <div>
          <label className='text-sm text-slate-500'>Role</label>
          <p className='mt-2 capitalize text-slate-900 dark:text-white'>{user?.role || 'customer'}</p>
        </div>
        <button type='submit' disabled={saving} className='rounded-full bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-60'>
          {saving ? 'Saving...' : 'Save changes'}
        </button>
      </form>
    </DashboardLayout>
  );
}
