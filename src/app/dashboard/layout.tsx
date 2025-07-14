// import { BottomNavigation } from '@/components/layouts/bottom-navigation';
// import HeaderLayout from '@/components/molecules/header';

import { auth } from '@/services/auth';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import Cookies from 'js-cookie';
import { SidebarProvider } from '@/components/ui/sidebar';

import { cn } from '@/lib/utils';
import { AppSidebar } from '@/components/layouts/app-sidebar';

export const metadata: Metadata = {
  title: 'Web Authentication',
  description: 'Web Authentication',
};

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const defaultOpen = Cookies.get('sidebar_state') !== 'false';
  const session = await auth();

  // Jika tidak ada session, redirect ke login
  if (!session || !session?.accessToken) {
    redirect('/sign-in'); // Ganti path sesuai login page kamu
  }
  return (
    <div className="flex">
      <SidebarProvider defaultOpen={defaultOpen}>
        <AppSidebar />
        <main
          id="content"
          className={cn(
            'ml-auto w-full max-w-full',
            'peer-data-[state=collapsed]:w-[calc(100%-var(--sidebar-width-icon)-1rem)]',
            'peer-data-[state=expanded]:w-[calc(100%-var(--sidebar-width))]',
            'sm:transition-[width] sm:duration-200 sm:ease-linear',
            'flex h-svh flex-col',
            'group-data-[scroll-locked=1]/body:h-full',
            'has-[main.fixed-main]:group-data-[scroll-locked=1]/body:h-svh',
            'border border-slate-100',
          )}
        >
          <div className=" h-[calc(100vh-100px)]">
            <div className="mb-20 p-5 md:p-10 md:mb-0">{children}</div>
          </div>
        </main>
      </SidebarProvider>
    </div>
  );
}
