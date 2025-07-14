import {
  InfiniteData,
  useInfiniteQuery,
  UseInfiniteQueryResult,
  useMutation,
  UseMutationResult,
  useQuery,
  useQueryClient,
  UseQueryResult,
} from '@tanstack/react-query';
import { ApiResponse, HostManagementType, ParamsType } from '@/types/type';
import { fetchHostManagement, fetchHostManagementById } from './query';
import { AxiosResponse } from 'axios';
import { addHost, deleteHost, editHost } from './mutation';

export const useFetchHostManagement = <T extends object = Record<string, unknown>>(
  params?: ParamsType,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['host-management', params],
    queryFn: async () => fetchHostManagement<T>(params),
  });
};

// currently not used, but can be used in the future
export const useFetchHostManagementById = <T extends object = Record<string, unknown>>(
  id: string,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['host-management', id],
    queryFn: async () => await fetchHostManagementById<T>(id),
    enabled: !!id,
  });
};

export const useFetchHostManagementInfinite = <T extends object = Record<string, unknown>>(
  initialParams?: ParamsType,
): UseInfiniteQueryResult<InfiniteData<ApiResponse<T[]>>, Error> => {
  return useInfiniteQuery({
    queryKey: ['host-management-infinite', initialParams],
    queryFn: async ({ pageParam = 1 }) =>
      fetchHostManagement<ApiResponse<T>>({
        page: pageParam,
        limit: 5,
        ...initialParams,
      }),
    getNextPageParam: (lastPage) => {
      const pagination = lastPage.pagination;
      if (!pagination || pagination.page === undefined || pagination.total_page === undefined) {
        return undefined;
      }
      return pagination.page < pagination.total_page ? pagination.page + 1 : undefined;
    },
    initialPageParam: 1,
  });
};

type AddHostParams = Record<string, unknown>;
type UpdateHostParams = {
  id: string;
  params: Record<string, unknown>;
};

type DeleteParams = { id: string };

//  ==================== MUTATION ===================
export const useMutationAddHost = (): UseMutationResult<
  AxiosResponse,
  unknown,
  AddHostParams,
  { previousData?: HostManagementType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<
    AxiosResponse,
    unknown,
    AddHostParams,
    { previousData?: HostManagementType[] }
  >({
    mutationFn: async (params) => await addHost(params),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['host-management'] });
      const previousData = queryClient.getQueryData<HostManagementType[]>(['host-management']);
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['host-management'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['host-management'] });
    },
  });
};

export const useMutationUpdateHost = (): UseMutationResult<
  AxiosResponse,
  unknown,
  UpdateHostParams,
  { previousData?: HostManagementType[] }
> => {
  const queryClient = useQueryClient();
  return useMutation<
    AxiosResponse,
    unknown,
    UpdateHostParams,
    { previousData?: HostManagementType[] }
  >({
    mutationFn: async ({ id, params }) => await editHost(id, params),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['host-management'] });
      const previousData = queryClient.getQueryData<HostManagementType[]>(['host-management']);
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['host-management'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['host-management'] });
    },
  });
};

export const useMutationDeleteHost = (): UseMutationResult<
  AxiosResponse,
  unknown,
  DeleteParams,
  { previousData?: HostManagementType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<AxiosResponse, unknown, DeleteParams, { previousData?: HostManagementType[] }>(
    {
      mutationFn: async ({ id }) => await deleteHost(id),

      onMutate: async ({ id }) => {
        await queryClient.cancelQueries({ queryKey: ['host-management'] });
        const previousData = queryClient.getQueryData<HostManagementType[]>(['host-management']);

        if (previousData) {
          queryClient.setQueryData<HostManagementType[]>(
            ['host-management'],
            previousData.filter((account) => account.id !== id),
          );
        }
        return { previousData };
      },
      onError: (_err, _variables, context) => {
        if (context?.previousData) {
          queryClient.setQueryData(['host-management'], context.previousData);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries({ queryKey: ['host-management'] });
      },
    },
  );
};
