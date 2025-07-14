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
import { ApiResponse, HostEndpointType, ParamsType } from '@/types/type';
import { AxiosResponse } from 'axios';
import { fetchHostEndpointManagement, fetchHostEndpointManagementById } from './query';
import { addHostEndpoint, deleteHostEndpoint, editHostEndpoint } from './mutation';

export const useFetchHostEndpointManagement = <T extends object = Record<string, unknown>>(
  params?: ParamsType,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['host-endpoint-management', params],
    queryFn: async () => fetchHostEndpointManagement<T>(params),
  });
};

export const useFetchHostEndpointManagementById = <T extends object = Record<string, unknown>>(
  id: string,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['host-endpoint-management-id', id],
    queryFn: async () => await fetchHostEndpointManagementById<T>(id),
  });
};

export const useFetchHostEndpointManagementInfinite = <T extends object = Record<string, unknown>>(
  initialParams?: ParamsType,
): UseInfiniteQueryResult<InfiniteData<ApiResponse<T[]>>, Error> => {
  return useInfiniteQuery({
    queryKey: ['host-endpoint-management-infinite', initialParams],
    queryFn: async ({ pageParam = 1 }) =>
      fetchHostEndpointManagement<ApiResponse<T>>({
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

//  ==================== MUTATION ===================

type AddHostParams = Record<string, unknown>;
type UpdateHostParams = {
  id: string;
  params: Record<string, unknown>;
};
type DeleteHostEndpointParams = { id: string };

export const useMutationAddHostEndpoint = (): UseMutationResult<
  AxiosResponse,
  unknown,
  AddHostParams,
  { previousData?: HostEndpointType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<AxiosResponse, unknown, AddHostParams, { previousData?: HostEndpointType[] }>({
    mutationFn: async (params) => await addHostEndpoint(params),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['host-endpoint-management'] });
      await queryClient.cancelQueries({ queryKey: ['host-endpoint-management-infinite'] });
      const previousData = queryClient.getQueryData<HostEndpointType[]>([
        'host-endpoint-management',
      ]);
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['host-endpoint-management'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['host-endpoint-management'] });
      queryClient.invalidateQueries({ queryKey: ['host-endpoint-management-infinite'] });
    },
  });
};

export const useMutationUpdateHostEndpoint = (): UseMutationResult<
  AxiosResponse,
  unknown,
  UpdateHostParams,
  { previousData?: HostEndpointType[] }
> => {
  const queryClient = useQueryClient();
  return useMutation<
    AxiosResponse,
    unknown,
    UpdateHostParams,
    { previousData?: HostEndpointType[] }
  >({
    mutationFn: async ({ id, params }) => await editHostEndpoint(id, params),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['host-endpoint-management'] });
      await queryClient.cancelQueries({ queryKey: ['host-endpoint-management-infinite'] });

      const previousData = queryClient.getQueryData<HostEndpointType[]>([
        'host-endpoint-management',
      ]);
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['host-endpoint-management'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['host-endpoint-management'] });
      queryClient.invalidateQueries({ queryKey: ['host-endpoint-management-infinite'] });
    },
  });
};

export const useMutationDeleteHostEndpoint = (): UseMutationResult<
  AxiosResponse,
  unknown,
  DeleteHostEndpointParams,
  { previousData?: HostEndpointType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<
    AxiosResponse,
    unknown,
    DeleteHostEndpointParams,
    { previousData?: HostEndpointType[] }
  >({
    mutationFn: async ({ id }) => await deleteHostEndpoint(id),

    onMutate: async ({ id }) => {
      await queryClient.cancelQueries({ queryKey: ['host-endpoint-management'] });
      const previousData = queryClient.getQueryData<HostEndpointType[]>([
        'host-endpoint-management',
      ]);

      if (previousData) {
        queryClient.setQueryData<HostEndpointType[]>(
          ['host-endpoint-management'],
          previousData.filter((hostMenu) => hostMenu.id !== id),
        );
      }
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['host-endpoint-management'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['host-endpoint-management'] });
    },
  });
};
