import { axiosInstance } from '@/configs/client/axios';
import { ParamsType } from '@/types/type';

export const fetchRoleManagement = async <T extends object>(params?: ParamsType): Promise<T> => {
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
    const response = await axiosInstance.get<T>(`/auth/role${query ? `?${query}` : ''}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const fetchRoleById = async <T extends object>(id: string): Promise<T> => {
  try {
    const response = await axiosInstance.get<T>(`/auth/role/${id}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

/**
 * Due to permission is based on the role, all query handled inside role services
 */

export const fetchPermissionRole = async <T extends object>(params?: ParamsType): Promise<T> => {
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
    const response = await axiosInstance.get<T>(`/auth/permission${query ? `?${query}` : ''}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const FetchPermissionById = async <T extends object>(id: string): Promise<T> => {
  try {
    const response = await axiosInstance.get<T>(`/auth/permission/${id}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
