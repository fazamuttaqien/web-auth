import { AccountType, ParamsType } from '@/types/type';
import {
  useMutation,
  UseMutationResult,
  useQuery,
  useQueryClient,
  UseQueryResult,
} from '@tanstack/react-query';
import { fetchUser, fetchUserById } from './query';
import { addUser, deleteUser, editUser } from './mutation';
import type { AxiosResponse } from 'axios';

//  ================== QUERY ================= //
export const useFetchUser = <T extends object = Record<string, unknown>>(
  params?: ParamsType,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['user', params],
    queryFn: () => fetchUser<T>(params),
  });
};

export const useFetchUserById = <T extends object = Record<string, unknown>>(
  id?: string,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['user-detail', id],
    queryFn: () => fetchUserById<T>(id!),
    enabled: !!id,
  });
};

//  ================== MUTATION ================= //
// type DeleteUserParams = { id: string };

type AddAccountParams = Record<string, unknown>;
type UpdateAccountParams = {
  id: string;
  params: Record<string, unknown>;
};
type DeleteUserParams = { id: string };

export const useMutationAddUser = (): UseMutationResult<
  AxiosResponse,
  unknown,
  AddAccountParams,
  { previousData?: AccountType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<AxiosResponse, unknown, AddAccountParams, { previousData?: AccountType[] }>({
    mutationFn: async (params) => await addUser(params),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['user'] });
      const previousData = queryClient.getQueryData<AccountType[]>(['user']);
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['user'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
};

export const useMutationUpdateUser = (): UseMutationResult<
  AxiosResponse,
  unknown,
  UpdateAccountParams,
  { previousData?: AccountType[] }
> => {
  const queryClient = useQueryClient();
  return useMutation<AxiosResponse, unknown, UpdateAccountParams, { previousData?: AccountType[] }>(
    {
      mutationFn: async ({ id, params }) => await editUser(id, params),
      onMutate: async () => {
        await queryClient.cancelQueries({ queryKey: ['user'] });
        const previousData = queryClient.getQueryData<AccountType[]>(['user']);
        return { previousData };
      },
      onError: (_err, _variables, context) => {
        if (context?.previousData) {
          queryClient.setQueryData(['user'], context.previousData);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries({ queryKey: ['user'] });
      },
    },
  );
};

export const useMutationDeleteUser = (): UseMutationResult<
  AxiosResponse,
  unknown,
  DeleteUserParams,
  { previousData?: AccountType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<AxiosResponse, unknown, DeleteUserParams, { previousData?: AccountType[] }>({
    mutationFn: async ({ id }) => await deleteUser(id),

    onMutate: async ({ id }) => {
      await queryClient.cancelQueries({ queryKey: ['user'] });
      const previousData = queryClient.getQueryData<AccountType[]>(['user']);

      if (previousData) {
        queryClient.setQueryData<AccountType[]>(
          ['user'],
          previousData.filter((account) => account.id !== id),
        );
      }
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['user'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
};
