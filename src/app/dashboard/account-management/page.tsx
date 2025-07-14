import { Metadata } from 'next';
import { WEB_TITLE } from '@/configs/constant';
import AccountManagementScreen from './_screens/screen';
import { Card } from '@/components/molecules/card';

export const metadata: Metadata = {
  title: `${WEB_TITLE} | Account Management`,
  description: 'Web Auth',
};

export default function AccountManagementPage() {
  return (
    <Card className="p-6">
      <AccountManagementScreen />
    </Card>
  );
}
