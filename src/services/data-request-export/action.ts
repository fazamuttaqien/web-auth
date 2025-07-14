import { useQuery, UseQueryResult } from '@tanstack/react-query';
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

export const useDownloadFile = (params?: ParamsType, options?: { enabled?: boolean }) => {
  return useQuery<Blob | null>({
    queryKey: ['download-file', params],
    queryFn: () => downloadFile(params),
    enabled: options?.enabled ?? true,
  });
};
