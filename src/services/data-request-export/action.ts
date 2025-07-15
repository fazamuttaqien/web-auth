import { useQuery, UseQueryResult, useMutation, UseMutationResult } from '@tanstack/react-query';
import { downloadFile, fetchLogActivityExport, fetchRequestExport } from './query';
import { ParamsType } from '@/types/type';

export const useFetchRequestExport = <T extends object = Record<string, unknown>>(
  params?: ParamsType,
  options?: { enabled?: boolean },
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['request-export', params],
    queryFn: async () => fetchRequestExport<T>(params),
    enabled: options?.enabled ?? true,
  });
};

export const useFetchLogActivityExport = <T extends object = Record<string, unknown>>(
  params?: ParamsType,
  options?: { enabled?: boolean },
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['log-activity-export', params],
    queryFn: async () => fetchLogActivityExport<T>(params),
    enabled: options?.enabled ?? true,
  });
};

export const useDownloadFile = (): UseMutationResult<
  Blob | null,
  Error,
  ParamsType | undefined
> => {
  return useMutation<Blob | null, Error, ParamsType | undefined>({
    mutationFn: (params) => downloadFile(params),
  });
};
