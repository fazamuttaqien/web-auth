'use client';
import { useRouter } from 'next/navigation';

import { TopNavigationBar } from '@/components/organisms/top-navigation-bar';
import { HOST_MENU_PAGE } from '../_constant';
import { HostDetailScreen } from './host-detail-screen';
import { HostMenuTableScreen } from './host-menu-table-screen';
import { Card } from '@/components/molecules/card';

export default function HostMenuManagementScreen() {
  const router = useRouter();

  return (
    <>
      <TopNavigationBar
        paths={HOST_MENU_PAGE.NAV.breadcrumb}
        buttonLabel={HOST_MENU_PAGE.NAV.buttonLabel}
        onButtonClick={() => router.push(HOST_MENU_PAGE.NAV.routerPath)}
      />
      <Card className="p-4 mt-5">
        <HostDetailScreen />
        <div className="my-5">
          <HostMenuTableScreen />
        </div>
      </Card>
    </>
  );
}
