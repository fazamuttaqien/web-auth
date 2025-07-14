import { axiosInstance } from '@/configs/client/axios';
import { AxiosPromise } from 'axios';

export const deleteAccount = async (id: string): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.delete(`/auth/admin/${id}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const addAccount = async (params: Record<string, unknown>): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.post(`/auth/admin`, params);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
