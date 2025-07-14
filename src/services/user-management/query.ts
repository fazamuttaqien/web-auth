// this is handled for user management based on the host not user logged in in web auth
import { axiosInstance } from '@/configs/client/axios';
import { ParamsType } from '@/types/type';

export const fetchUser = async <T extends object>(params?: ParamsType): Promise<T> => {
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
    const response = await axiosInstance.get<T>(`/auth/user${query ? `?${query}` : ''}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const fetchUserById = async <T extends object>(id: string): Promise<T> => {
  try {
    const response = await axiosInstance.get<T>(`/auth/user/${id}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
