import { Metadata } from 'next';
import { WEB_TITLE } from '@/configs/constant';
import UserManagementScreen from './_screens/screen';

export const metadata: Metadata = {
  title: `${WEB_TITLE} | User Management`,
  description: 'Web Auth',
};

export default function UserManagementPage() {
  return <UserManagementScreen />;
}
