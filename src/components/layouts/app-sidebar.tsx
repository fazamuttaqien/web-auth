'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import { sidebarData } from '@/data/sidebar-data';
import { NavGroupCustom } from './nav-group-custom';
import { NavUser } from './nav-user';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { BASE_PATH } from '@/configs/constant';
import { Separator } from '../ui/separator';

const Logo = `/${BASE_PATH}/assets/logo/logo-au.svg`;
const SidebarLogo = () => {
  const { state } = useSidebar();

  return (
    <div className={cn('flex items-center ', state === 'expanded' ? 'gap-2' : 'gap-0')}>
      <div className="sidebar-logo w-[50px] h-[50px] bg-[#FFF5E0] flex justify-center items-center rounded-lg">
        <Image width={26} height={26} src={Logo} alt="tni au" />
      </div>
      <div
        className={cn(
          'ease-linear duration-200 text-nowrap ',
          state === 'expanded' ? 'opacity-100' : 'opacity-0 w-0',
        )}
      >
        <h5 className="text-lg font-semibold">Authentication</h5>
        <p className="text-xs font-light">Dashboard AI by AssistX</p>
      </div>
    </div>
  );
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" variant="floating" {...props}>
      <SidebarHeader className="my-2">
        <SidebarLogo />
      </SidebarHeader>
      <SidebarContent>
        {sidebarData.navGroups.map((props) => (
          <NavGroupCustom key={props.title} {...props} />
        ))}
      </SidebarContent>
      <Separator className="my-2" />
      <SidebarFooter>
        <NavUser user={sidebarData.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
