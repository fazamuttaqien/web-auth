import { Metadata } from 'next';
import AccountManagementScreenCreate from './_screen/screen';
import { WEB_TITLE } from '@/configs/constant';

export const metadata: Metadata = {
  title: `${WEB_TITLE} | Create Account Management`,
  description: 'Web Auth',
};

export default function AccountManagementCreatePage() {
  return <AccountManagementScreenCreate />;
}
