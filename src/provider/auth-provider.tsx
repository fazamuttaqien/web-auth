'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useAuthStore } from '@/store/common/use-auth-store';

// this provider help to get token on the client side, due to if we called the next auth getSession in api client , it will always request session every api called
export function AuthSyncProvider() {
  const { data: session, status } = useSession();
  const setToken = useAuthStore((s) => s.setToken);

  useEffect(() => {
    if (status === 'authenticated' && session?.accessToken) {
      setToken(session.accessToken);
    }
  }, [status, session, setToken]);

  return null;
}
