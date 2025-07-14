import { Metadata } from 'next';
import { WEB_TITLE } from '@/configs/constant';
import HostManagementScreen from './_screens/screen';

export const metadata: Metadata = {
  title: `${WEB_TITLE} | Host Management`,
  description: 'Web Auth',
};

export default function HostManagementPage() {
  return <HostManagementScreen />;
}
