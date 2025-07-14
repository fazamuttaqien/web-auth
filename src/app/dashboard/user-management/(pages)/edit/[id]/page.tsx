import { Metadata } from 'next';
import { WEB_TITLE } from '@/configs/constant';
import AccountManagementScreenEdit from './_screens/screen';

export const metadata: Metadata = {
  title: `${WEB_TITLE} | Edit User Management`,
  description: 'Web Auth',
};

export default function AccountManagementEditPage() {
  return <AccountManagementScreenEdit />;
}
