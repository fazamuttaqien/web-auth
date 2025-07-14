// Protecting routes with next-auth
// https://next-auth.js.org/configuration/nextjs#middleware
// https://nextjs.org/docs/app/building-your-application/routing/middleware

import { auth } from './services/auth';
import { BASE_PATH } from './configs/constant';
import { NextResponse } from 'next/server';

// idk if this code still infinite routing, please fix
// COUNT DEVELOPER FIX: 3
// FINALLY FIXED just need to change the next.config.ts redirect 💀

export default auth(async (req) => {
  const { pathname, origin } = req.nextUrl;
  const isAuthenticated = req.auth && !req.auth.error;

  const signInPath = `/${BASE_PATH}/sign-in`;

  if (!isAuthenticated) {
    if (pathname === signInPath) {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL(signInPath, origin));
  }

  if (isAuthenticated && pathname === signInPath) {
    return NextResponse.redirect(new URL(`/${BASE_PATH}`, origin));
  }

  // allow all response
  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!api|_next/|static/|.*\\.(?:png|jpg|jpeg|svg|webp|ico|css|js|woff2?)$).*)'],
};
