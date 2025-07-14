'use client';

import React from 'react';
import { SessionProvider, SessionProviderProps } from 'next-auth/react';
import ThemeProvider from '@/theme/theme-provider';
import { BASE_PATH } from '@/configs/constant';
import { ReactQueryProviders } from './react-query-provider';
export default function Providers({
  session,
  children,
}: {
  session: SessionProviderProps['session'];
  children: React.ReactNode;
}) {
  return (
    <>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <SessionProvider basePath={`/${BASE_PATH}/api/auth`} session={session}>
          <ReactQueryProviders>{children}</ReactQueryProviders>
        </SessionProvider>
      </ThemeProvider>
    </>
  );
}
