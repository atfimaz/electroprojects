import { Briefcase, FileText, GraduationCap, ShoppingBag, Wrench } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Link, Navigate } from 'react-router-dom';
import api from '../services/api';
import DashboardLayout from '../layouts/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuthContext } from '../contexts/AuthContext';

export default function DashboardPage() {
  const { user } = useAuthContext();
  const isAdmin = user?.role === 'admin';
  const firstName = user?.name?.split(' ')[0] || 'there';

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders'],
    enabled: !isAdmin,
    queryFn: async () => {
      const { data } = await api.get('/orders/my');
      return data.orders;
    },
  });

  const { data: serviceRequests = [] } = useQuery({
    queryKey: ['service-requests'],
    enabled: !isAdmin,
    queryFn: async () => {
      const { data } = await api.get('/requests/service-requests');
      return data.requests || [];
    },
  });

  if (isAdmin) {
    return <Navigate to='/admin' replace />;
  }

  const summaryCards = [
    { title: 'Orders', value: String(orders.length), icon: ShoppingBag, to: '/dashboard/orders', hint: 'Track purchases' },
    { title: 'Services', value: String(serviceRequests.length), icon: Wrench, to: '/dashboard/services', hint: 'Your requests' },
    { title: 'Courses', value: 'Browse', icon: GraduationCap, to: '/dashboard/courses', hint: 'Learning hub' },
  ];

  return (
    <DashboardLayout
      eyebrow='Account'
      title={`Welcome back, ${firstName}`}
      description='Track orders, service requests, and learning from your customer workspace.'
    >
      <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              to={card.to}
              className='rounded-[1.75rem] border border-slate-200 bg-white/90 p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-blue-700'
            >
              <div className='flex items-start justify-between gap-4'>
                <div>
                  <p className='text-sm text-slate-500 dark:text-slate-400'>{card.title}</p>
                  <p className='mt-2 text-2xl font-semibold text-slate-900 dark:text-white'>{card.value}</p>
                  <p className='mt-2 text-xs text-slate-500 dark:text-slate-400'>{card.hint}</p>
                </div>
                <div className='rounded-2xl bg-blue-100 p-3 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'>
                  <Icon size={18} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className='grid gap-6 lg:grid-cols-[1.1fr_0.9fr]'>
        <div className='rounded-[1.75rem] border border-slate-200 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90'>
          <div className='flex items-center justify-between gap-3'>
            <div className='flex items-center gap-2 text-blue-600'>
              <Briefcase className='h-5 w-5' />
              <h2 className='text-xl font-semibold text-slate-900 dark:text-white'>Recent orders</h2>
            </div>
            <Link to='/dashboard/orders' className='text-sm font-medium text-blue-600 hover:text-blue-700'>
              View all
            </Link>
          </div>
          {isLoading ? (
            <div className='mt-6'>
              <LoadingSpinner />
            </div>
          ) : orders.length === 0 ? (
            <div className='mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center dark:border-slate-700 dark:bg-slate-800/50'>
              <p className='text-sm text-slate-600 dark:text-slate-400'>No orders yet. Browse the shop to get started.</p>
              <Link to='/shop' className='mt-4 inline-flex rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white'>
                Browse shop
              </Link>
            </div>
          ) : (
            <div className='mt-4 space-y-3'>
              {orders.slice(0, 4).map((order) => (
                <div
                  key={order._id}
                  className='flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-800'
                >
                  <div>
                    <p className='font-medium text-slate-900 dark:text-white'>
                      Order #{order._id.slice(-8).toUpperCase()}
                    </p>
                    <p className='mt-1 capitalize text-slate-500'>{order.status}</p>
                  </div>
                  <p className='font-semibold text-slate-900 dark:text-white'>
                    ${Number(order.total || 0).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className='rounded-[1.75rem] border border-slate-200 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90'>
          <div className='flex items-center gap-2 text-cyan-600'>
            <FileText className='h-5 w-5' />
            <h2 className='text-xl font-semibold text-slate-900 dark:text-white'>Quick links</h2>
          </div>
          <div className='mt-4 space-y-3'>
            <Link to='/shop' className='block rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-700'>
              Browse shop
            </Link>
            <Link to='/learning' className='block rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-700'>
              View courses
            </Link>
            <Link to='/services' className='block rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-700'>
              Request a service
            </Link>
            <Link to='/cart' className='block rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-700'>
              View cart
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
