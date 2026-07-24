import { useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '../services/api';
import DashboardLayout from '../layouts/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

export default function DashboardUsersPage() {
  const queryClient = useQueryClient();

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const { data } = await api.get('/users');
      return data.users;
    },
  });

  const handleRoleChange = async (userId, role) => {
    try {
      await api.put(`/users/${userId}`, { role });
      toast.success('User role updated');
      queryClient.invalidateQueries({ queryKey: ['users'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update user');
    }
  };

  return (
    <DashboardLayout title='Users' description='Manage customer and admin accounts.'>
      {isLoading ? (
        <LoadingSpinner />
      ) : users.length === 0 ? (
        <EmptyState title='No users found' description='Registered users will appear here.' />
      ) : (
        <div className='overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900'>
          <table className='w-full text-left text-sm'>
            <thead className='border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800'>
              <tr>
                <th className='px-6 py-4 font-semibold text-slate-900 dark:text-white'>Name</th>
                <th className='px-6 py-4 font-semibold text-slate-900 dark:text-white'>Email</th>
                <th className='px-6 py-4 font-semibold text-slate-900 dark:text-white'>Role</th>
                <th className='px-6 py-4 font-semibold text-slate-900 dark:text-white'>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className='border-b border-slate-100 dark:border-slate-800'>
                  <td className='px-6 py-4 text-slate-900 dark:text-white'>{user.name}</td>
                  <td className='px-6 py-4 text-slate-600 dark:text-slate-400'>{user.email}</td>
                  <td className='px-6 py-4'>
                    <select
                      className='rounded-xl border border-slate-300 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800'
                      value={user.role}
                      onChange={(e) => handleRoleChange(user._id, e.target.value)}
                    >
                      <option value='customer'>Customer</option>
                      <option value='admin'>Admin</option>
                    </select>
                  </td>
                  <td className='px-6 py-4 text-slate-500'>{new Date(user.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
