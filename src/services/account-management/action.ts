import { AccountType, ParamsType } from '@/types/type';
import {
  useMutation,
  UseMutationResult,
  useQuery,
  useQueryClient,
  UseQueryResult,
} from '@tanstack/react-query';
import { fetchAccount } from './query';
import { addAccount, deleteAccount } from './mutation';
import type { AxiosResponse } from 'axios';

//  ================== QUERY ================= //
export const useFetchAccount = <T extends object = Record<string, unknown>>(
  params?: ParamsType,
): UseQueryResult<T> => {
  return useQuery<T>({
    queryKey: ['account', params],
    queryFn: () => fetchAccount<T>(params),
  });
};

//  ================== MUTATION ================= //
type DeleteAccountParams = { id: string };

export const useMutationDeleteAccount = (): UseMutationResult<
  AxiosResponse,
  unknown,
  DeleteAccountParams,
  { previousData?: AccountType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<AxiosResponse, unknown, DeleteAccountParams, { previousData?: AccountType[] }>(
    {
      mutationFn: async ({ id }) => await deleteAccount(id),

      onMutate: async ({ id }) => {
        await queryClient.cancelQueries({ queryKey: ['account'] });
        const previousData = queryClient.getQueryData<AccountType[]>(['account']);

        if (previousData) {
          queryClient.setQueryData<AccountType[]>(
            ['account'],
            previousData.filter((account) => account.id !== id),
          );
        }
        return { previousData };
      },
      onError: (_err, _variables, context) => {
        if (context?.previousData) {
          queryClient.setQueryData(['account'], context.previousData);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries({ queryKey: ['account'] });
      },
    },
  );
};

type AddAccountParams = Record<string, unknown>;

export const useMutationAddAcount = (): UseMutationResult<
  AxiosResponse,
  unknown,
  AddAccountParams,
  { previousData?: AccountType[] }
> => {
  const queryClient = useQueryClient();

  return useMutation<AxiosResponse, unknown, AddAccountParams, { previousData?: AccountType[] }>({
    mutationFn: async (params) => await addAccount(params),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['account'] });
      const previousData = queryClient.getQueryData<AccountType[]>(['account']);
      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(['account'], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['account'] });
    },
  });
};
