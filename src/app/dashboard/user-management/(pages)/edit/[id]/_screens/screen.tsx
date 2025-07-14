'use client';
import { useParams, useRouter } from 'next/navigation';

import PageHeader from '@/components/molecules/header/page-header';
import { Card } from '@/components/molecules/card';
import { TopNavigationBar } from '@/components/organisms/top-navigation-bar';
import ErrorAlert from '@/components/atoms/error-alert';
import { USER_EDIT_PAGE } from '@/app/dashboard/user-management/_constant';
import { useFetchUserById } from '@/services/user-management/action';

import UserFormEdit from '../../../_components/user-form-edit';
import { ApiResponse, SelectOption, UserType } from '@/types/type';

type ExtendedUserFormValue = UserType & {
  role_id?: string[];
  role_selected?: SelectOption;
  role_name?: string[];
};

export default function AccountManagementScreenEdit() {
  const router = useRouter();
  const { id } = useParams();
  const normalizedId = Array.isArray(id) ? id[0] : id;
  const { data, isLoading, isRefetching, isRefetchError, isError } =
    useFetchUserById<ApiResponse<Partial<ExtendedUserFormValue>>>(normalizedId);

  // TODO: fix the issue user related the default value

  return (
    <>
      <TopNavigationBar
        paths={USER_EDIT_PAGE.NAV.breadcrumb}
        buttonLabel={USER_EDIT_PAGE.NAV.buttonLabel}
        onButtonClick={() => router.push(USER_EDIT_PAGE.NAV.routerPath)}
      />
      <Card className="p-4 mt-5">
        <PageHeader title={USER_EDIT_PAGE.HEADER.title} description={USER_EDIT_PAGE.HEADER.desc} />
        <div className="mt-8">
          {isError || isRefetchError ? (
            <ErrorAlert text={USER_EDIT_PAGE.ERROR_TEXT} />
          ) : (
            <div className="mt-8">
              <UserFormEdit
                defaultValues={
                  !isLoading && data?.data
                    ? {
                        ...data.data,
                        role: String(data.data.role?.[0]?.id ?? ''),
                      }
                    : {}
                }
                userId={normalizedId}
                isLoadingDetail={isLoading || isRefetching}
              />
            </div>
          )}
        </div>
      </Card>
    </>
  );
}
