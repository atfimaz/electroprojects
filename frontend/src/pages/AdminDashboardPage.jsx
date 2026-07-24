import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { BarChart3, Package, ShoppingCart, Users, ShieldCheck, BadgeCheck, BookOpen, GraduationCap, Wrench, Mail, AlertTriangle } from 'lucide-react';
import api from '../services/api';
import DashboardLayout from '../layouts/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AdminDashboardPage() {
  const { data: analytics, isLoading } = useQuery({
    queryKey: ['admin', 'analytics'],
    queryFn: async () => {
      const { data } = await api.get('/site/analytics');
      return data.analytics;
    },
  });

  const { data: health, isLoading: healthLoading, isError: healthError } = useQuery({
    queryKey: ['health'],
    queryFn: async () => {
      const { data } = await api.get('/health');
      return data;
    },
    refetchInterval: 60_000,
  });

  const cards = [
    { title: 'Revenue', value: `$${analytics?.revenue || 0}`, icon: BarChart3 },
    { title: 'Orders', value: String(analytics?.orders || 0), icon: ShoppingCart },
    { title: 'Customers', value: String(analytics?.users || 0), icon: Users },
    { title: 'Products', value: String(analytics?.products || 0), icon: Package },
  ];

  const quickLinks = [
    { title: 'Manage products', description: 'Create, edit, and remove marketplace products.', to: '/admin/products', icon: Package },
    { title: 'Manage courses', description: 'Publish and update learning content.', to: '/dashboard/courses', icon: GraduationCap },
    { title: 'Manage blog', description: 'Write and publish engineering articles.', to: '/dashboard/blog', icon: BookOpen },
    { title: 'Service requests', description: 'Review engineering and 3D print inquiries.', to: '/dashboard/services', icon: Wrench },
    { title: 'Contact inbox', description: 'Review customer inquiries and support messages.', to: '/dashboard/contact', icon: Mail },
    { title: 'User management', description: 'View accounts and assign roles.', to: '/dashboard/users', icon: Users },
  ];

  const healthLabel = healthLoading
    ? 'Checking system…'
    : healthError || !health?.success
      ? 'System degraded'
      : 'System healthy';

  const healthOk = !healthLoading && !healthError && Boolean(health?.success);

  return (
    <DashboardLayout
      eyebrow='Admin'
      title='Marketplace overview'
      description='Monitor revenue, orders, users, and fulfillment health in one view.'
    >
      <div className='flex flex-wrap items-center justify-between gap-3 rounded-[1.75rem] border border-slate-200 bg-white/90 px-5 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90'>
        <p className='text-sm text-slate-600 dark:text-slate-400'>Platform health status</p>
        <div className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium ${healthLoading ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300' : healthOk ? 'bg-emerald-500/10 text-emerald-600' : 'bg-rose-500/10 text-rose-600'}`}>
          {healthOk ? <BadgeCheck className='h-4 w-4' /> : <AlertTriangle className='h-4 w-4' />}
          {healthLabel}
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className='rounded-[1.75rem] border border-slate-200 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90'
            >
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm text-slate-500 dark:text-slate-400'>{card.title}</p>
                  <p className='mt-2 text-2xl font-semibold text-slate-900 dark:text-white'>{card.value}</p>
                </div>
                <div className='rounded-2xl bg-blue-100 p-3 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'>
                  <card.icon size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <div className='grid gap-6 lg:grid-cols-[1.05fr_0.95fr]'>
        <div className='rounded-[1.75rem] border border-slate-200 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90'>
          <div className='flex items-center gap-2 text-blue-600'>
            <ShieldCheck className='h-5 w-5' />
            <h3 className='text-xl font-semibold text-slate-900 dark:text-white'>Admin modules</h3>
          </div>
          <div className='mt-4 grid gap-4'>
            {quickLinks.map((section) => {
              const Icon = section.icon;
              return (
                <Link
                  key={section.title}
                  to={section.to}
                  className='rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-800 dark:hover:border-blue-700'
                >
                  <div className='flex items-center gap-3'>
                    <Icon className='h-5 w-5 text-blue-600' />
                    <h4 className='font-semibold text-slate-900 dark:text-white'>{section.title}</h4>
                  </div>
                  <p className='mt-2 text-sm text-slate-600 dark:text-slate-400'>{section.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
        <div className='rounded-[1.75rem] border border-slate-200 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90'>
          <h3 className='text-xl font-semibold text-slate-900 dark:text-white'>Platform stats</h3>
          <div className='mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400'>
            <p>Total users: {analytics?.users || 0}</p>
            <p>Total orders: {analytics?.orders || 0}</p>
            <p>Total products: {analytics?.products || 0}</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
