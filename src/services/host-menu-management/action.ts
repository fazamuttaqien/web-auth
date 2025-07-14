import {
  useMutation,
  UseMutationResult,
  useQuery,
  useQueryClient,
  UseQueryResult,
} from '@tanstack/react-query';
import { HostMenuType, ParamsType } from '@/types/type';
import { AxiosResponse } from 'axios';
import { addHostMenu, deleteHostMenu, editHostMenu } from './mutation';
import { fetchHostMenuManagement, fetchHostMenuManagementById } from './query';

export const useFetchHostMenuManagement = <T extends object = Record<string, unknown>>(
  params?: ParamsType,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['host-menu-management', params],
    queryFn: async () => fetchHostMenuManagement<T>(params),
  });
};

export const useFetchHostMenuManagementById = <T extends object = Record<string, unknown>>(
  id: string,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['host-menu-management-id', id],
    queryFn: async () => await fetchHostMenuManagementById<T>(id),
  });
};

//  ==================== MUTATION ===================

type AddHostParams = Record<string, unknown>;
type UpdateHostParams = {
  id: string;
  params: Record<string, unknown>;
};
type DeleteHostMenuParams = { id: string };

export const useMutationAddHostMenu = (): UseMutationResult<
  AxiosResponse,
  unknown,
  AddHostParams,
  { previousData?: HostMenuType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<AxiosResponse, unknown, AddHostParams, { previousData?: HostMenuType[] }>({
    mutationFn: async (params) => await addHostMenu(params),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['host-menu-management'] });
      const previousData = queryClient.getQueryData<HostMenuType[]>(['host-menu-management']);
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['host-menu-management'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['host-menu-management'] });
    },
  });
};

export const useMutationUpdateHostMenu = (): UseMutationResult<
  AxiosResponse,
  unknown,
  UpdateHostParams,
  { previousData?: HostMenuType[] }
> => {
  const queryClient = useQueryClient();
  return useMutation<AxiosResponse, unknown, UpdateHostParams, { previousData?: HostMenuType[] }>({
    mutationFn: async ({ id, params }) => await editHostMenu(id, params),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['host-menu-management'] });
      const previousData = queryClient.getQueryData<HostMenuType[]>(['host-menu-management']);
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['host-menu-management'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['host-menu-management'] });
    },
  });
};

export const useMutationDeleteHostMenu = (): UseMutationResult<
  AxiosResponse,
  unknown,
  DeleteHostMenuParams,
  { previousData?: HostMenuType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<
    AxiosResponse,
    unknown,
    DeleteHostMenuParams,
    { previousData?: HostMenuType[] }
  >({
    mutationFn: async ({ id }) => await deleteHostMenu(id),

    onMutate: async ({ id }) => {
      await queryClient.cancelQueries({ queryKey: ['host-menu-management'] });
      const previousData = queryClient.getQueryData<HostMenuType[]>(['host-menu-management']);

      if (previousData) {
        queryClient.setQueryData<HostMenuType[]>(
          ['host-menu-management'],
          previousData.filter((hostMenu) => hostMenu.id !== id),
        );
      }
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['host-menu-management'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['host-menu-management'] });
    },
  });
};
