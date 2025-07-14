// ♻️ not using anymore due to modular code to make it easier to handler, but still keep this for purpose things
// please check inside auth folder

// import { NextAuthConfig } from 'next-auth';
// import axios from 'axios';

// import CredentialProvider from 'next-auth/providers/credentials';

// declare module 'next-auth' {
//   interface User {
//     accessToken?: string;
//     refreshToken?: string;
//     accessTokenExpires?: number;
//   }

//   interface Session {
//     accessToken?: string;
//     refreshToken?: string;
//     accessTokenExpires?: number;
//   }
// }

// const BASE_URL_API = process.env.NEXT_PUBLIC_BASE_URL_API;
// const JWT_EXPIRED = Date.now() + 60 * 30 * 1000; // 30 minutes
// export const authConfig: NextAuthConfig = {
//   providers: [
//     CredentialProvider({
//       name: 'Credentials',
//       credentials: {
//         username: { label: 'Username', type: 'username' },
//         password: { label: 'Password', type: 'password' },
//       },
//       // eslint-disable-next-line @typescript-eslint/no-explicit-any
//       async authorize(credentials): Promise<any | null> {
//         if (!credentials?.username || !credentials?.password) {
//           return null;
//         }

//         try {
//           const response = await axios.post(`${BASE_URL_API}/auth/auth/admin/login`, {
//             username: credentials.username,
//             password: credentials.password,
//           });

//           const data = response.data?.data;
//           return {
//             id: '',
//             name: '',
//             email: '',
//             accessToken: data.access_token,
//             refreshToken: data.refresh_token,
//             accessTokenExpires: JWT_EXPIRED,
//           };
//         } catch (error) {
//           console.error('Auth error:', error);
//           return null;
//         }
//       },
//     }),
//   ],
//   callbacks: {
//     async jwt({ token, user }) {
//       if (user) {
//         token.accessToken = user?.accessToken;
//         token.refreshToken = user?.refreshToken;
//         token.accessTokenExpires = JWT_EXPIRED;
//         return token;
//       }
//       const isExpired =
//         token.accessTokenExpires && Date.now() > (token.accessTokenExpires as number);

//       if (!isExpired) return token;

//       try {
//         const res = await axios.post(`${BASE_URL_API}/auth/auth/admin/refresh`, {
//           refresh_token: token.refreshToken,
//         });

//         const refreshed = res.data?.data;

//         token.accessToken = refreshed.access_token;
//         token.refreshToken = refreshed.refresh_token;
//         token.accessTokenExpires = JWT_EXPIRED;

//         return token;
//       } catch (err) {
//         console.error('Token refresh failed', err);
//         return token;
//       }
//     },
//     async session({ session, token }) {
//       session.accessToken = token.accessToken as string | undefined;
//       session.refreshToken = token.refreshToken as string | undefined;

//       try {
//         const profileRes = await axios.get(`${BASE_URL_API}/auth/auth/admin/profile`, {
//           headers: {
//             Authorization: `Bearer ${token.accessToken}`,
//           },
//         });

//         session.user = {
//           id: profileRes.data?.data.id || '',
//           email: profileRes.data?.data.email || '',
//           emailVerified: profileRes.data?.data.emailVerified || null,
//           name: profileRes.data?.data.username || '',
//         };
//       } catch (err) {
//         console.error('Failed to fetch profile', err);
//         session.user = {
//           emailVerified: null,
//           id: '',
//           name: '',
//           email: '',
//           accessToken: '',
//           refreshToken: '',
//         };
//       }

//       return session;
//     },
//   },
//   pages: {
//     signIn: '/sign-in',
//   },
//   session: {
//     strategy: 'jwt',
//   },
//   secret: process.env.AUTH_SECRET,
// };

// export default authConfig;
