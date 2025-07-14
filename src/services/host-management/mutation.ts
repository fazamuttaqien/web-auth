import { axiosInstance } from '@/configs/client/axios';
import { AxiosPromise } from 'axios';

export const addHost = async (params: Record<string, unknown>): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.post(`/auth/host`, params);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const editHost = async (
  id: string,
  params: Record<string, unknown>,
): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.put(`/auth/host/${id}`, params);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const deleteHost = async (id: string): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.delete(`/auth/host/${id}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
