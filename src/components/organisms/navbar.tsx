'use client';

import { cn } from '@/lib/utils';
import Logo from '../molecules/logo';
import {
  navigationActiveStyle,
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
} from '@/components/ui/navigation-menu';
import { navigationMenuLinkStyle } from '../ui/navigation-menu';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Account from '../molecules/account';
import { Separator } from '../atoms/separator';
import { Button } from '../atoms/button';
import { LogOut } from 'lucide-react';
import { NavigationItem } from '@/types/type';

const navigation: NavigationItem[] = [
  {
    name: 'List Services',
    pathname: '/dashboard/services',
    link: '/dashboard/services',
  },
  {
    name: 'Setup Config',
    pathname: '/dashboard/configs/manage-data-config',
    link: '/dashboard/configs/manage-data-config',
  },
  {
    name: 'Docs',
    pathname: '/dashboard/configs/docs',
    link: '/dashboard/docs',
  },
];

const Navbar = () => {
  const pathname = usePathname();
  const isAuth = false;

  const renderLogin = () => {
    if (!isAuth) {
      return (
        <Button type="button" variant="secondary">
          Login
        </Button>
      );
    }
    return (
      <>
        <Account />
        <Button size="icon" className="m-0" variant="icon">
          <LogOut />
        </Button>
      </>
    );
  };
  return (
    <>
      <nav className={cn('bg-neutral-950')}>
        <div className="px-10 mx-auto flex justify-between items-center py-3">
          <div className="">
            <Logo />
          </div>
          <div className="flex items-center  space-x-4">
            <NavigationMenu className="flex items-center">
              {navigation.map((item) => (
                <NavigationMenuItem key={item.name}>
                  <Link href={item.link} legacyBehavior passHref>
                    <NavigationMenuLink
                      className={cn(
                        navigationMenuLinkStyle(),
                        pathname === item.pathname && navigationActiveStyle(),
                      )}
                    >
                      {item.name}
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenu>

            {/* account */}
            <Separator className="border-[#E2E8F0]" orientation="vertical">
              &nbsp;
            </Separator>
            {renderLogin()}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
