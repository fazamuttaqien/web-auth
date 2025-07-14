import { BASE_URL_API } from '@/configs/constant';
import { getJwtExpiry, refreshAccessToken } from './utils';
import axios from 'axios';
import { JWT } from 'next-auth/jwt';
import { Session, User } from 'next-auth';

interface JWTCallbackParams {
  token: JWT;
  user?: User;
  // session?: any;
}

interface SessionCallbackParams {
  session: Session;
  token: JWT;
}

export const callbacks = {
  async jwt({ token, user }: JWTCallbackParams): Promise<JWT> {
    // on first login will checking user
    if (user) {
      token.accessToken = user?.accessToken;
      token.refreshToken = user?.refreshToken;
      token.accessTokenExpires = getJwtExpiry();
      return token;
    }

    // const isExpired = token.accessTokenExpires && Date.now() > (token.accessTokenExpires as number);
    const isExpired =
      token.accessTokenExpires && Date.now() > (token.accessTokenExpires as number) - 60 * 1000;

    if (!isExpired) return token;

    // handle if there is new token will return access_token data
    try {
      const newTokens = await refreshAccessToken(token.refreshToken as string);
      return {
        ...token,
        ...newTokens,
      };
    } catch (err) {
      console.error('error fetching refresh token', err);
      return {
        ...token,
        error: 'RefreshAccessTokenError',
        accessToken: undefined,
        accessTokenExpires: 0,
      };
    }
  },
  async session({ session, token }: SessionCallbackParams): Promise<Session> {
    session.accessToken = token.accessToken as string | undefined;
    session.refreshToken = token.refreshToken as string | undefined;

    try {
      const profileRes = await axios.get(`${BASE_URL_API}/auth/auth/admin/profile`, {
        headers: {
          Authorization: `Bearer ${token.accessToken}`,
        },
      });

      session.user = {
        id: profileRes.data?.data.id || '',
        email: profileRes.data?.data.email || '',
        emailVerified: profileRes.data?.data.emailVerified || null,
        name: profileRes.data?.data.username || '',
        accessToken: token.accessToken as string,
        refreshToken: token.refreshToken as string,
      };
    } catch (err) {
      console.error('Failed to fetch profile', err);
      session.user = {
        emailVerified: null,
        id: '',
        name: '',
        email: '',
        accessToken: '',
        refreshToken: '',
      };
    }

    return session;
  },
};
