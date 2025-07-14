import { Metadata } from 'next';
import { WEB_TITLE } from '@/configs/constant';
import AccountManagementScreenDetail from './_screens/screen';

export const metadata: Metadata = {
  title: `${WEB_TITLE} | Detail User Management`,
  description: 'Web Auth',
};

export default function AccountManagementDetailPage() {
  return <AccountManagementScreenDetail />;
}
