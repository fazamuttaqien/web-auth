import { axiosInstance } from '@/configs/client/axios';
import { AxiosPromise } from 'axios';

export const addHostMenu = async (params: Record<string, unknown>): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.post(`/auth/module`, params);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const editHostMenu = async (
  id: string,
  params: Record<string, unknown>,
): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.put(`/auth/module/${id}`, params);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const deleteHostMenu = async (id: string): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.delete(`/auth/module/${id}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
