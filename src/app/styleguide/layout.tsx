import Cookies from 'js-cookie';
import { SidebarProvider } from '@/components/ui/sidebar';
import type { Metadata } from 'next';
import { cn } from '@/lib/utils';
import { AppSidebar } from '@/components/layouts/app-sidebar';
export const metadata: Metadata = {
  title: 'Web Authentication',
  description: 'Web Authentication',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const defaultOpen = Cookies.get('sidebar_state') !== 'false';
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
          )}
        >
          <div className=" h-[calc(100vh-100px)]">
            <div className={cn('mb-20 p-5 m-10 md:mb-0', 'border border-slate-100 rounded-md')}>
              {children}
            </div>
          </div>
        </main>
      </SidebarProvider>
    </div>
  );
}
