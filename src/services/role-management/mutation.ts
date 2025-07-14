import { axiosInstance } from '@/configs/client/axios';
import { AxiosPromise } from 'axios';

export const addRole = async (params: Record<string, unknown>): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.post(`/auth/role`, params);
    return response;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const editRole = async (
  id: string,
  params: Record<string, unknown>,
): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.put(`/auth/role/${id}`, params);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const deleteRole = async (id: string): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.delete(`/auth/role/${id}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const addPermissionsRole = async (
  params: Record<string, unknown>,
): Promise<AxiosPromise> => {
  try {
    const response = await axiosInstance.post(`/auth/permission`, params);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
