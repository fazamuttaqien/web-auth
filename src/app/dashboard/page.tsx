import { Button } from '@/components/atoms/button';
import PageHeader from '@/components/molecules/header/page-header';
import { Plus } from 'lucide-react';

export default function DashboardHome() {
  return (
    <>
      <PageHeader title="Dashboard" description="Manage your user here or you can add new user">
        <Button variant="outline-default">
          <Plus />
          New user
        </Button>
      </PageHeader>
    </>
  );
}
