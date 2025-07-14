import { axiosInstance } from '@/configs/client/axios';
import { AxiosPromise } from 'axios';

export const addHostEndpoint = async (params: Record<string, unknown>): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.post(`/auth/endpoint`, params);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const editHostEndpoint = async (
  id: string,
  params: Record<string, unknown>,
): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.put(`/auth/endpoint/${id}`, params);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const deleteHostEndpoint = async (id: string): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.delete(`/auth/endpoint/${id}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
