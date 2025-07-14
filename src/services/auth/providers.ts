import { BASE_URL_API } from '@/configs/constant';
import axios from 'axios';
import CredentialProvider from 'next-auth/providers/credentials';
import { getJwtExpiry } from './utils';

export const providers = [
  CredentialProvider({
    name: 'Credentials',
    credentials: {
      username: { label: 'Username', type: 'username' },
      password: { label: 'Password', type: 'password' },
    },
    async authorize(credentials) {
      if (!credentials?.username || !credentials?.password) {
        return null;
      }

      try {
        const response = await axios.post(`${BASE_URL_API}/auth/auth/admin/login`, {
          username: credentials.username,
          password: credentials.password,
        });

        const data = response.data?.data;

        const results = {
          id: '',
          name: '',
          email: '',
          accessToken: data.access_token,
          refreshToken: data.refresh_token,
          accessTokenExpires: getJwtExpiry(),
        };
        return results;
      } catch (error) {
        console.error('Auth error:', error);
        return null;
      }
    },
  }),
];
