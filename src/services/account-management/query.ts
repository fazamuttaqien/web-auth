import { axiosInstance } from '@/configs/client/axios';
import { ParamsType } from '@/types/type';

export const fetchAccount = async <T extends object>(params?: ParamsType): Promise<T> => {
  const query = new URLSearchParams(
    Object.entries(params ?? {}).reduce(
      (acc, [key, value]) => {
        acc[key] = String(value);
        return acc;
      },
      {} as Record<string, string>,
    ),
  ).toString();
  try {
    const response = await axiosInstance.get<T>(`/auth/admin${query ? `?${query}` : ''}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
