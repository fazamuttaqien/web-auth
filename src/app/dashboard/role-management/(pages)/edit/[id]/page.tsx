import { Metadata } from 'next';
import { WEB_TITLE } from '@/configs/constant';
import RoleManagementScreenEdit from './_screens/screen';

export const metadata: Metadata = {
  title: `${WEB_TITLE} | Edit Role Management`,
  description: 'Web Auth',
};

export default function AccountManagementEditPage() {
  return <RoleManagementScreenEdit />;
}
