'use client';
import { useParams, useRouter } from 'next/navigation';

import PageHeader from '@/components/molecules/header/page-header';
import { Card } from '@/components/molecules/card';
import { TopNavigationBar } from '@/components/organisms/top-navigation-bar';
import ErrorAlert from '@/components/atoms/error-alert';
import { useFetchUserById } from '@/services/user-management/action';

import UserFormEdit from '../../../_components/user-form-edit';
import { ApiResponse, SelectOption, UserType } from '@/types/type';
import { USER_VIEW_PAGE } from '@/app/dashboard/user-management/_constant/view';

type ExtendedUserFormValue = UserType & {
  role_id?: string[];
  role_selected?: SelectOption;
  role_name?: string[];
};

export default function AccountManagementScreenDetail() {
  const router = useRouter();
  const { id } = useParams();
  const normalizedId = Array.isArray(id) ? id[0] : id;
  const { data, isLoading, isRefetching, isRefetchError, isError } =
    useFetchUserById<ApiResponse<Partial<ExtendedUserFormValue>>>(normalizedId);

  const isDetailPage = true;

  // TODO: fix the issue user related the default value

  return (
    <>
      <TopNavigationBar
        paths={USER_VIEW_PAGE.NAV.breadcrumb}
        buttonLabel={USER_VIEW_PAGE.NAV.buttonLabel}
        onButtonClick={() => router.push(USER_VIEW_PAGE.NAV.routerPath)}
      />
      <Card className="p-4 mt-5">
        <PageHeader title={USER_VIEW_PAGE.HEADER.title} description={USER_VIEW_PAGE.HEADER.desc} />
        <div className="mt-8">
          {isError || isRefetchError ? (
            <ErrorAlert text={USER_VIEW_PAGE.ERROR_TEXT} />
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
                isReadOnly={isDetailPage}
              />
            </div>
          )}
        </div>
      </Card>
    </>
  );
}
