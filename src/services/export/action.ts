import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { exportLogActivity } from './query';
import { ParamsType } from '@/types/type';

// export const useExportLogActivity = <T extends object = Record<string, unknown>>(
//   params?: ParamsType,
// ): UseQueryResult<T> => {
//   return useQuery<T>({
//     queryKey: ['export-log-activity', params],
//     queryFn: async () => exportLogActivity<T>(params),
//     enabled: !!params?.format,
//   });
// };
export const useExportLogActivity = <
  T extends object = Record<string, unknown>,
>(): UseMutationResult<T, unknown, ParamsType> => {
  return useMutation<T, unknown, ParamsType>({
    mutationFn: exportLogActivity,
  });
};
