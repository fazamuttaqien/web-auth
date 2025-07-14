'use client';
import { useRouter } from 'next/navigation';

import { TopNavigationBar } from '@/components/organisms/top-navigation-bar';
import { HOST_ENDPOINT_PAGE } from '../_constant';
import { HostDetailScreen } from './host-detail-screen';
import { Card } from '@/components/molecules/card';
import { HostEndpointTableScreen } from './endpoint/endpoint-table-screen';
import { HostActionTableScreen } from './action/action-table-screen';

export default function HostEndpointManagementScreen() {
  const router = useRouter();

  return (
    <>
      <TopNavigationBar
        paths={HOST_ENDPOINT_PAGE.NAV.breadcrumb}
        buttonLabel={HOST_ENDPOINT_PAGE.NAV.buttonLabel}
        onButtonClick={() => router.push(HOST_ENDPOINT_PAGE.NAV.routerPath)}
      />
      <Card className="p-4 mt-5">
        <HostDetailScreen />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Card className="p-4 mt-5">
            <HostEndpointTableScreen />
          </Card>
          <Card className="p-4 mt-5">
            <HostActionTableScreen />
          </Card>
        </div>
      </Card>
    </>
  );
}
