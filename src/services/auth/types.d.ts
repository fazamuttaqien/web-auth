import 'next-auth';

declare module 'next-auth' {
  interface NextAuthConfig {
    trustHost?: boolean | ((host: string) => boolean);
  }
  interface User {
    accessToken?: string;
    refreshToken?: string;
    accessTokenExpires?: number;
    emailVerified?: string | boolean | null | Date;
    access_token?: string;
  }

  interface Session {
    accessToken?: string;
    refreshToken?: string;
    accessTokenExpires?: number;
    user?: User;
    error?: string;
  }
}
