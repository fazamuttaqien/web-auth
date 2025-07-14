import { Metadata } from 'next';
import { WEB_TITLE } from '@/configs/constant';
import DataRequestExportScreen from './_screens/screen';

export const metadata: Metadata = {
  title: `${WEB_TITLE} |  Request Export`,
  description: 'Web Auth',
};

export default function RequestExportPage() {
  return <DataRequestExportScreen />;
}
