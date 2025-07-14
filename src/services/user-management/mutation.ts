import { axiosInstance } from '@/configs/client/axios';
import { AxiosPromise } from 'axios';

export const addUser = async (params: Record<string, unknown>): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.post(`/auth/user`, params);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const editUser = async (
  id: string,
  params: Record<string, unknown>,
): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.put(`/auth/user/${id}`, params);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
export const deleteUser = async (id: string): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.delete(`/auth/user/${id}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
