import { useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuthContext } from '../contexts/AuthContext';
import DashboardLayout from '../layouts/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const serviceStatuses = ['submitted', 'reviewing', 'quoted', 'in-progress', 'completed'];
const printStatuses = ['submitted', 'reviewing', 'printing', 'packed', 'shipped', 'delivered'];

export default function DashboardServicesPage() {
  const { user } = useAuthContext();
  const isAdmin = user?.role === 'admin';
  const queryClient = useQueryClient();

  const { data: serviceRequests = [], isLoading: servicesLoading } = useQuery({
    queryKey: ['service-requests', isAdmin],
    queryFn: async () => {
      const url = isAdmin ? '/requests/admin/service-requests' : '/requests/service-requests';
      const { data } = await api.get(url);
      return data.requests;
    },
  });

  const { data: printRequests = [], isLoading: printsLoading } = useQuery({
    queryKey: ['print-requests', isAdmin],
    queryFn: async () => {
      const url = isAdmin ? '/requests/admin/print-requests' : '/requests/print-requests';
      const { data } = await api.get(url);
      return data.requests;
    },
  });

  const updateServiceStatus = async (id, status) => {
    try {
      await api.put(`/requests/service-requests/${id}/status`, { status });
      toast.success('Status updated');
      queryClient.invalidateQueries({ queryKey: ['service-requests'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update status');
    }
  };

  const updatePrintStatus = async (id, status) => {
    try {
      await api.put(`/requests/print-requests/${id}/status`, { status });
      toast.success('Status updated');
      queryClient.invalidateQueries({ queryKey: ['print-requests'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update status');
    }
  };

  const isLoading = servicesLoading || printsLoading;

  return (
    <DashboardLayout title="Service requests" description={isAdmin ? 'Review all engineering service and 3D print requests.' : 'Track your service inquiries and 3D print jobs.'}>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Engineering services</h2>
            {serviceRequests.length === 0 ? (
              <EmptyState title="No service requests" description="Submit a request from the Services page." />
            ) : (
              serviceRequests.map((request) => (
                <div key={request._id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold text-slate-900 dark:text-white">{request.serviceType}</p>
                    {isAdmin ? (
                      <select className="rounded-xl border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800" value={request.status} onChange={(e) => updateServiceStatus(request._id, e.target.value)}>
                        {serviceStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    ) : (
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">{request.status}</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{request.description}</p>
                  {isAdmin && request.user ? <p className="mt-2 text-xs text-slate-500">By: {request.user.name}</p> : null}
                </div>
              ))
            )}
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">3D print requests</h2>
            {printRequests.length === 0 ? (
              <EmptyState title="No print requests" description="Submit a request from the 3D Printing page." />
            ) : (
              printRequests.map((request) => (
                <div key={request._id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold text-slate-900 dark:text-white">{request.title}</p>
                    {isAdmin ? (
                      <select className="rounded-xl border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800" value={request.status} onChange={(e) => updatePrintStatus(request._id, e.target.value)}>
                        {printStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    ) : (
                      <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300">{request.status}</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{request.material} • Qty: {request.quantity}</p>
                  {isAdmin && request.user ? <p className="mt-2 text-xs text-slate-500">By: {request.user.name}</p> : null}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
