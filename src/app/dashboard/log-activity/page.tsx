import { Metadata } from 'next';
import { WEB_TITLE } from '@/configs/constant';
import LogActivityScreen from './_screens/screen';

export const metadata: Metadata = {
  title: `${WEB_TITLE} | Log Activity`,
  description: 'Web Auth',
};

export default function LogActivityPage() {
  return <LogActivityScreen />;
}
