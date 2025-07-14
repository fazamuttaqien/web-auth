import { Metadata } from 'next';
import { WEB_TITLE } from '@/configs/constant';
import HostMenuManagementScreen from './_screens/screen';

export const metadata: Metadata = {
  title: `${WEB_TITLE} | Host Menu Management`,
  description: 'Web Auth',
};

export default function HostMenuManagementPage() {
  return <HostMenuManagementScreen />;
}
