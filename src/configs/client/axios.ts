import axios from 'axios';
import { BASE_URL_API } from '../constant';
import { useAuthStore } from '@/store/common/use-auth-store';
import { refreshAccessToken } from '@/services/auth/utils';
import { getSession, signOut } from 'next-auth/react';
export const axiosInstance = axios.create({
  baseURL: `${BASE_URL_API}`,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// refresh token i think can handled on server side

// reference https://medium.com/@velja/token-refresh-with-axios-interceptors-for-a-seamless-authentication-experience-854b06064bde
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    console.log(error.response, error, 'error interceptor');
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // mark request as retried to avoid infinite loop
      try {
        const session = await getSession();
        const refreshToken = session?.refreshToken;
        const response = await refreshAccessToken(refreshToken as string);
        if (response) {
          const { accessToken: access_token } = response;
          axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
          return axiosInstance(originalRequest);
        }
      } catch (refreshError) {
        console.error('token refresh failed:', refreshError);

        await signOut({ callbackUrl: '/sign-in' });
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  },
);
