import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuthContext } from '../contexts/AuthContext';
import DashboardLayout from '../layouts/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const statuses = ['pending', 'processing', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled', 'refunded'];

export default function DashboardOrdersPage() {
  const { user } = useAuthContext();
  const isAdmin = user?.role === 'admin';
  const queryClient = useQueryClient();

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders', isAdmin],
    queryFn: async () => {
      const url = isAdmin ? '/orders' : '/orders/my';
      const { data } = await api.get(url);
      return data.orders;
    },
  });

  const updateStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      toast.success('Order status updated');
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update order');
    }
  };

  return (
    <DashboardLayout title="Orders" description={isAdmin ? 'Manage all customer orders.' : 'Your order history.'}>
      {isLoading ? (
        <LoadingSpinner />
      ) : orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          description="When you place an order, it will appear here."
          action={<Link to="/shop" className="inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white">Start shopping</Link>}
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">Order #{order._id.slice(-8).toUpperCase()}</p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">${order.total?.toFixed(2)}</p>
                  {isAdmin && order.user ? <p className="mt-1 text-xs text-slate-500">{order.user.name} ({order.user.email})</p> : null}
                </div>
                <div className="text-right text-sm">
                  {isAdmin ? (
                    <select
                      className="rounded-xl border border-slate-300 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800"
                      value={order.status}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                    >
                      {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  ) : (
                    <p className="capitalize text-slate-600 dark:text-slate-400">Status: {order.status}</p>
                  )}
                  <p className="mt-1 capitalize text-slate-500">Payment: {order.paymentStatus}</p>
                </div>
              </div>
              <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {order.items?.map((item, index) => (
                  <div key={item._id || index} className="flex justify-between">
                    <span>{item.product?.name || 'Product'} × {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
