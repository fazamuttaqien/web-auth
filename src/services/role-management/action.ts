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
import { ApiResponse, ParamsType, RoleManagementType } from '@/types/type';
import { fetchPermissionRole, fetchRoleById, fetchRoleManagement } from './query';
import { AxiosResponse } from 'axios';
import { addPermissionsRole, addRole, deleteRole, editRole } from './mutation';

export const useFetchRoleManagement = <T extends object = Record<string, unknown>>(
  params?: ParamsType,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['role-management', params],
    queryFn: () => fetchRoleManagement<T>(params),
    enabled: !!params?.host_id,
  });
};

export const useFetchRoleManagementById = <T extends object = Record<string, unknown>>(
  id: string,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['role-management', id],
    queryFn: async () => await fetchRoleById<T>(id),
    enabled: !!id,
  });
};

export const useFetchRoleManagementInfinite = <T extends object = Record<string, unknown>>(
  initialParams?: ParamsType,
  enabled?: boolean,
): UseInfiniteQueryResult<InfiniteData<ApiResponse<T[]>>, Error> => {
  return useInfiniteQuery({
    queryKey: ['role-management-infinite', initialParams],
    enabled: enabled,
    queryFn: async ({ pageParam = 1 }) =>
      fetchRoleManagement<ApiResponse<T>>({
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

export const useFetchRolePermissionManagement = <T extends object = Record<string, unknown>>(
  params?: ParamsType,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['permission-management', params],
    queryFn: () => fetchPermissionRole<T>(params),
    enabled: !!params?.role_id,
  });
};

//  ================== MUTATION ================= //
type DeleteParams = { id: string };
type BodyParams = Record<string, unknown>;
type UpdateParams = {
  id: string;
  params: BodyParams;
};

//  ==================== MUTATION ===================
export const useMutationAddRole = (): UseMutationResult<
  AxiosResponse,
  unknown,
  BodyParams,
  { previousData?: RoleManagementType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<AxiosResponse, unknown, BodyParams, { previousData?: RoleManagementType[] }>({
    mutationFn: async (params) => await addRole(params),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['role-management'] });
      const previousData = queryClient.getQueryData<RoleManagementType[]>(['role-management']);
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['role-management'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['role-management'] });
    },
  });
};

export const useMutationUpdateRole = (): UseMutationResult<
  AxiosResponse,
  unknown,
  UpdateParams,
  { previousData?: RoleManagementType[] }
> => {
  const queryClient = useQueryClient();
  return useMutation<AxiosResponse, unknown, UpdateParams, { previousData?: RoleManagementType[] }>(
    {
      mutationFn: async ({ id, params }) => await editRole(id, params),
      onMutate: async () => {
        await queryClient.cancelQueries({ queryKey: ['role-management'] });
        const previousData = queryClient.getQueryData<RoleManagementType[]>(['role-management']);
        return { previousData };
      },
      onError: (_err, _variables, context) => {
        if (context?.previousData) {
          queryClient.setQueryData(['role-management'], context.previousData);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries({ queryKey: ['role-management'] });
      },
    },
  );
};

export const useMutationDeleteRole = (): UseMutationResult<
  AxiosResponse,
  unknown,
  DeleteParams,
  { previousData?: RoleManagementType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<AxiosResponse, unknown, DeleteParams, { previousData?: RoleManagementType[] }>(
    {
      mutationFn: async ({ id }) => await deleteRole(id),

      onMutate: async ({ id }) => {
        await queryClient.cancelQueries({ queryKey: ['role-management'] });
        const previousData = queryClient.getQueryData<RoleManagementType[]>(['role-management']);

        if (previousData) {
          queryClient.setQueryData<RoleManagementType[]>(
            ['role-management'],
            previousData.filter((account) => account.id !== id),
          );
        }
        return { previousData };
      },
      onError: (_err, _variables, context) => {
        if (context?.previousData) {
          queryClient.setQueryData(['role-management'], context.previousData);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries({ queryKey: ['role-management'] });
      },
    },
  );
};

// Role permission action
export const useMutationAddRolePermissions = (): UseMutationResult<
  AxiosResponse,
  unknown,
  BodyParams,
  { previousData?: RoleManagementType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<AxiosResponse, unknown, BodyParams, { previousData?: RoleManagementType[] }>({
    mutationFn: async (params) => await addPermissionsRole(params),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['permission-management'] });
      const previousData = queryClient.getQueryData<RoleManagementType[]>([
        'permission-management',
      ]);
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['permission-management'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['permission-management'] });
    },
  });
};
