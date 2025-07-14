'use client';
import { useParams, useRouter } from 'next/navigation';

import PageHeader from '@/components/molecules/header/page-header';
import { Card } from '@/components/molecules/card';
import { TopNavigationBar } from '@/components/organisms/top-navigation-bar';

import { ROLE_EDIT_PAGE } from '@/app/dashboard/role-management/_constant';
import RoleFormEdit from '../../../_components/form/role-edit-form';
import { LoaderBackdrop } from '@/components/molecules/loader-backdrop';
import { useFetchRoleManagementById } from '@/services/role-management/action';
import { ApiResponse, RoleManagementType } from '@/types/type';
import { RolePermissionTableScreen } from './permission-table-screen';

type ExtendedRoleFormValue = RoleManagementType & {
  host?: string;
  role_name?: string;
};

export default function RoleManagementScreenEdit() {
  const router = useRouter();
  const { id } = useParams();
  const normalizedId = typeof id === 'string' ? id : String(id);

  const { data, isLoading } =
    useFetchRoleManagementById<ApiResponse<Partial<ExtendedRoleFormValue>>>(normalizedId);

  return (
    <>
      {isLoading && <LoaderBackdrop />}
      <TopNavigationBar
        paths={ROLE_EDIT_PAGE.NAV.breadcrumb}
        buttonLabel={ROLE_EDIT_PAGE.NAV.buttonLabel}
        onButtonClick={() => router.push(ROLE_EDIT_PAGE.NAV.routerPath)}
      />
      <Card className="p-4 mt-5">
        <PageHeader title={ROLE_EDIT_PAGE.HEADER.title} description={ROLE_EDIT_PAGE.HEADER.desc} />
        <div className="mt-8">
          <RoleFormEdit
            defaultValues={!isLoading ? data?.data : {}}
            roleId={normalizedId}
            isReadOnly
          />
        </div>
      </Card>

      <Card className="p-4 mt-5">
        <PageHeader
          required
          title={ROLE_EDIT_PAGE.ENDPOINT.title}
          description={ROLE_EDIT_PAGE.ENDPOINT.desc}
        />
        <div className="relative w-full h-auto mt-4">
          <RolePermissionTableScreen isReadOnly />
        </div>
      </Card>
    </>
  );
}
