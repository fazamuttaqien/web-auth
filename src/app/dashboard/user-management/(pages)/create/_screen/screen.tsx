'use client';
import { useRouter } from 'next/navigation';

import PageHeader from '@/components/molecules/header/page-header';
import { Card } from '@/components/molecules/card';
import { TopNavigationBar } from '@/components/organisms/top-navigation-bar';

import UserForm from '../../_components/user-form';
import { USER_ADD_PAGE } from '../../../_constant';

export default function AccountManagementScreenCreate() {
  const router = useRouter();
  return (
    <>
      <TopNavigationBar
        paths={USER_ADD_PAGE.NAV.breadcrumb}
        buttonLabel={USER_ADD_PAGE.NAV.buttonLabel}
        onButtonClick={() => router.push(USER_ADD_PAGE.NAV.routerPath)}
      />
      <Card className="p-4 mt-5">
        <PageHeader title={USER_ADD_PAGE.HEADER.title} description={USER_ADD_PAGE.HEADER.desc} />
        <div className="mt-8">
          <UserForm />
        </div>
      </Card>
    </>
  );
}
