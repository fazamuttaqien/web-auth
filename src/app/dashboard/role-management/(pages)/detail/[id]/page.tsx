import { Metadata } from 'next';
import { WEB_TITLE } from '@/configs/constant';
import RoleManagementScreenEdit from './_screens/screen';

export const metadata: Metadata = {
  title: `${WEB_TITLE} | Detail User Management`,
  description: 'Web Auth',
};

export default function RoleManagementDetailPage() {
  return <RoleManagementScreenEdit />;
}
