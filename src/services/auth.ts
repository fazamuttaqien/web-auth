import NextAuth from 'next-auth';
import authConfig from '@/services/auth/config';

export const { auth, handlers, signOut, signIn } = NextAuth(authConfig);
