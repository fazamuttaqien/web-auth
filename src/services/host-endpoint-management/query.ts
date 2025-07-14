import { axiosInstance } from '@/configs/client/axios';
import { ParamsType } from '@/types/type';

export const fetchHostEndpointManagement = async <T extends object>(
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
    const response = await axiosInstance.get<T>(`/auth/endpoint${query ? `?${query}` : ''}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const fetchHostEndpointManagementById = async <T extends object>(id: string): Promise<T> => {
  try {
    if (id) {
      const response = await axiosInstance.get<T>(`/auth/endpoint/${id}`);
      return response.data;
    }
    throw new Error('ID is required to fetch host endpoint management by ID');
  } catch (error) {
    console.error(error);
    throw error;
  }
};
