import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { fetchLogActivity } from './query';
import { ParamsType } from '@/types/type';

export const useFetchLogActivity = <T extends object = Record<string, unknown>>(
  params?: ParamsType,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['log-activity', params],
    queryFn: async () => fetchLogActivity<T>(params),
  });
};
