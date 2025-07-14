import { Metadata } from 'next';
import { WEB_TITLE } from '@/configs/constant';
import RoleManagementScreen from './_screens/screen';

export const metadata: Metadata = {
  title: `${WEB_TITLE} | Role Management`,
  description: 'Web Auth',
};

export default function UserManagementPage() {
  return <RoleManagementScreen />;
}
