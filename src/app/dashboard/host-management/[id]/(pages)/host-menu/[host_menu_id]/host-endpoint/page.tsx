import { Metadata } from 'next';
import { WEB_TITLE } from '@/configs/constant';
import HostEndpointManagementScreen from './_screens/screen';
// import HostMenuManagementScreen from './_screens/screen';

export const metadata: Metadata = {
  title: `${WEB_TITLE} | Host Endpoint Management`,
  description: 'Web Auth',
};

export default function HostEndpointManagementPage() {
  return (
    <>
      <HostEndpointManagementScreen />
    </>
  );
}
