'use client';
import { useRouter } from 'next/navigation';

import PageHeader from '@/components/molecules/header/page-header';
import { Card } from '@/components/molecules/card';
import { TopNavigationBar } from '@/components/organisms/top-navigation-bar';

import { ROLE_ADD_PAGE } from '../../../_constant';
import RoleFormEdit from '../../_components/form/role-edit-form';
import Image from 'next/image';
import { BASE_PATH } from '@/configs/constant';

export default function AccountManagementScreenCreate() {
  const router = useRouter();
  return (
    <>
      <TopNavigationBar
        paths={ROLE_ADD_PAGE.NAV.breadcrumb}
        buttonLabel={ROLE_ADD_PAGE.NAV.buttonLabel}
        onButtonClick={() => router.push(ROLE_ADD_PAGE.NAV.routerPath)}
      />
      <Card className="p-4 mt-5">
        <PageHeader title={ROLE_ADD_PAGE.HEADER.title} description={ROLE_ADD_PAGE.HEADER.desc} />
        <div className="mt-8">
          <RoleFormEdit isAddForm />
        </div>
      </Card>

      <Card className="p-4 mt-5">
        <PageHeader
          required
          title={ROLE_ADD_PAGE.ENDPOINT.title}
          description={ROLE_ADD_PAGE.ENDPOINT.desc}
        />
        <div className="relative w-full h-auto mt-4">
          <Image
            src={`/${BASE_PATH}/assets/img/table-blur.jpg`}
            alt="table"
            width={1920}
            height={400}
            className="object-contain h-auto border rounded-lg"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col text-center">
              <h4 className="text-lg font-semibold">Endpoint Data</h4>
              <p className="text-sm text-muted-foreground">
                There is no endpoint data yet. Please create role first before create endpoint.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </>
  );
}
