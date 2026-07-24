import { useQuery } from '@tanstack/react-query';
import api from '../services/api';

export default function useSiteVisibility() {
  const query = useQuery({
    queryKey: ['site-settings'],
    queryFn: async () => {
      const { data } = await api.get('/site/settings');
      return Object.fromEntries((data.settings || []).map((setting) => [setting.key, setting.value]));
    },
    staleTime: 30_000,
  });

  return {
    ...query,
    blogPageVisible: query.data?.blogPageVisible !== false,
    coursesPageVisible: query.data?.coursesPageVisible !== false,
  };
}
