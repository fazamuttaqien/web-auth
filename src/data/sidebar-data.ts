import { SidebarData } from '@/types/type';
import { History, Home, Server, Settings2, UserCog, Users } from 'lucide-react';

export const sidebarData: SidebarData = {
  user: {
    name: 'superman',
    email: 'supermanisdead@gmail.com',
    avatar: '/avatars/shadcn.jpg',
  },
  navGroups: [
    {
      title: 'Home',
      type: 'single-child',
      items: [
        {
          title: 'Home',
          icon: Home,
          items: [
            {
              title: 'Host Management',
              url: '/dashboard/host-management',
              icon: Server,
            },
            {
              title: 'Role Management',
              url: '/dashboard/role-management',
              icon: UserCog,
            },
            {
              title: 'User Management',
              url: '/dashboard/user-management',
              icon: Users,
            },
            {
              title: 'Log Activity',
              url: '/dashboard/log-activity',
              icon: History,
            },
          ],
        },
      ],
    },
    {
      title: 'Settings',
      items: [
        {
          title: 'Account Management',
          url: '/dashboard/account-management',
          icon: Settings2,
        },
        {
          title: 'Data Request Export',
          url: '/dashboard/data-request-export',
          icon: Settings2,
        },
      ],
    },
  ],
};
