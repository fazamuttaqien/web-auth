import { axiosInstance } from '@/configs/client/axios';
import { ApiResponse, ParamsType } from '@/types/type';

export const fetchHostActionManagement = async <T extends object>(
  params?: ParamsType,
): Promise<T> => {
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
    const response = await axiosInstance.get<T>(`/auth/action${query ? `?${query}` : ''}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const fetchActionMethods = async (): Promise<ApiResponse<string[]>> => {
  try {
    const response = await axiosInstance.get<ApiResponse<string[]>>(`/auth/method`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const fetchHostActionManagementById = async <T extends object>(id: string): Promise<T> => {
  try {
    if (id) {
      const response = await axiosInstance.get<T>(`/auth/action/${id}`);
      return response.data;
    }
    throw new Error('ID is required to fetch host action management by ID');
  } catch (error) {
    console.error(error);
    throw error;
  }
};
