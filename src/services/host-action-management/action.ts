import {
  useMutation,
  UseMutationResult,
  useQuery,
  useQueryClient,
  UseQueryResult,
} from '@tanstack/react-query';
import { ApiResponse, HostActionType, ParamsType } from '@/types/type';
import { AxiosResponse } from 'axios';
import {
  fetchHostActionManagement,
  fetchHostActionManagementById,
  fetchActionMethods,
} from './query';
import { addHostAction, deleteHostAction, editHostAction } from './mutation';

export const useFetchHostActionManagement = <T extends object = Record<string, unknown>>(
  params?: ParamsType,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['host-action-management', params],
    queryFn: async () => fetchHostActionManagement<T>(params),
    enabled: !!params?.endpoint_id,
  });
};

export const useFetchActionMethods = (): UseQueryResult<ApiResponse<string[]>> => {
  return useQuery({
    queryKey: ['host-action-methods'],
    queryFn: fetchActionMethods,
  });
};

export const useFetchHostActionManagementById = <T extends object = Record<string, unknown>>(
  id: string,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['host-action-management-id', id],
    queryFn: async () => await fetchHostActionManagementById<T>(id),
  });
};

//  ==================== MUTATION ===================

type AddHostParams = Record<string, unknown>;
type UpdateHostParams = {
  id: string;
  params: Record<string, unknown>;
};
type DeleteHostActionParams = { id: string };

export const useMutationAddHostAction = (): UseMutationResult<
  AxiosResponse,
  unknown,
  AddHostParams,
  { previousData?: HostActionType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<AxiosResponse, unknown, AddHostParams, { previousData?: HostActionType[] }>({
    mutationFn: async (params) => await addHostAction(params),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['host-action-management'] });
      const previousData = queryClient.getQueryData<HostActionType[]>(['host-action-management']);
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['host-action-management'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['host-action-management'] });
    },
  });
};

export const useMutationUpdateHostAction = (): UseMutationResult<
  AxiosResponse,
  unknown,
  UpdateHostParams,
  { previousData?: HostActionType[] }
> => {
  const queryClient = useQueryClient();
  return useMutation<AxiosResponse, unknown, UpdateHostParams, { previousData?: HostActionType[] }>(
    {
      mutationFn: async ({ id, params }) => await editHostAction(id, params),
      onMutate: async () => {
        await queryClient.cancelQueries({ queryKey: ['host-action-management'] });
        const previousData = queryClient.getQueryData<HostActionType[]>(['host-action-management']);
        return { previousData };
      },
      onError: (_err, _variables, context) => {
        if (context?.previousData) {
          queryClient.setQueryData(['host-action-management'], context.previousData);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries({ queryKey: ['host-action-management'] });
      },
    },
  );
};

export const useMutationDeleteHostAction = (): UseMutationResult<
  AxiosResponse,
  unknown,
  DeleteHostActionParams,
  { previousData?: HostActionType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<
    AxiosResponse,
    unknown,
    DeleteHostActionParams,
    { previousData?: HostActionType[] }
  >({
    mutationFn: async ({ id }) => await deleteHostAction(id),

    onMutate: async ({ id }) => {
      await queryClient.cancelQueries({ queryKey: ['host-action-management'] });
      const previousData = queryClient.getQueryData<HostActionType[]>(['host-action-management']);

      if (previousData) {
        queryClient.setQueryData<HostActionType[]>(
          ['host-action-management'],
          previousData.filter((hostMenu) => hostMenu.id !== id),
        );
      }
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['host-action-management'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['host-action-management'] });
    },
  });
};
