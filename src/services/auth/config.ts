import { NextAuthConfig } from 'next-auth';
import { providers } from './providers';
import { callbacks } from './callbacks';

const allowedHosts = process.env.AUTH_ALLOWED_HOSTS?.split(',') || [];

export const authConfig: NextAuthConfig = {
  trustHost:
    process.env.NODE_ENV === 'development'
      ? true
      : (host: string) => {
          const hostname = host.split(':')[0];
          return allowedHosts.includes(hostname);
        },

  providers,
  callbacks,
  pages: {
    signIn: '/sign-in',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
};

export default authConfig;
