import { useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '../services/api';
import DashboardLayout from '../layouts/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

export default function DashboardContactPage() {
  const queryClient = useQueryClient();

  const { data: messages = [], isLoading } = useQuery({
    queryKey: ['contact-messages'],
    queryFn: async () => {
      const { data } = await api.get('/site/contact-messages');
      return data.messages;
    },
  });

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/site/contact-messages/${id}`, { status });
      toast.success('Message updated');
      queryClient.invalidateQueries({ queryKey: ['contact-messages'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update message');
    }
  };

  return (
    <DashboardLayout title="Contact inbox" description="Review and respond to customer inquiries.">
      {isLoading ? (
        <LoadingSpinner />
      ) : messages.length === 0 ? (
        <EmptyState title="No messages" description="Contact form submissions will appear here." />
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message._id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{message.name}</p>
                  <p className="text-sm text-slate-500">{message.email}</p>
                  <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">{message.subject}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{message.message}</p>
                </div>
                <select
                  className="rounded-xl border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
                  value={message.status}
                  onChange={(e) => updateStatus(message._id, e.target.value)}
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
