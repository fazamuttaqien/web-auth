import { BASE_URL_API } from '@/configs/constant';
import axios from 'axios';

export const getJwtExpiry = () => Date.now() + 15 * 60 * 1000; // 15 minutes, it can be extend but we can set the jwt expiry (using the next auth) for handler before backend expired, idk why the next auth recommended this
export const refreshAccessToken = async (refreshToken: string) => {
  try {
    const response = await axios.post(
      `${BASE_URL_API}/auth/auth/admin/refresh`,
      {},
      {
        headers: {
          Authorization: `Bearer ${refreshToken}`,
        },
      },
    );

    const data = response.data?.data;
    return {
      accessToken: data.access_token,
      accessTokenExpires: getJwtExpiry(),
    };
  } catch (err) {
    console.error('Refresh token failed', err);
    return null;
  }
};
