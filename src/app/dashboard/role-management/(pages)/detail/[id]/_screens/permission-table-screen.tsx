'use client';
import { useParams } from 'next/navigation';
import { ApiResponse, RoleManagementType } from '@/types/type';
import { useEffect, useMemo, useState } from 'react';

import { useHostActionManagementStore } from '@/store/host/use-host-action-management-store';
import { PermissionTable } from '../../../_components/table/permission-table';
import { getColumns } from '../../../_components/table/column';
import { useFetchRolePermissionManagement } from '@/services/role-management/action';
import EmptyData from '../../../_components/table/empty-data';
import { CheckboxLabel } from '@/components/molecules/checkbox-label';
import { useRoleManagementStore } from '@/store/use-role-management-store';
import { transformModulesToCheckboxes } from '@/lib/utils';
import { usePermissionManagementStore } from '@/store/use-role-permission-management-store';
import PermissionManagementFilter from '../../../_components/table/filter';

interface RowExpandedCellProps {
  row: RoleManagementType;
  isReadOnly?: boolean;
}

const RowExpandedCell = ({ row, isReadOnly }: RowExpandedCellProps) => {
  const { module_name: moduleName } = row;
  const { checkboxStates, setCheckboxState, setMultipleCheckboxStates } = useRoleManagementStore();
  const entries = checkboxStates[moduleName] || [];

  const currentModuleEntries = checkboxStates[moduleName] || [];

  useEffect(() => {
    if (currentModuleEntries.length === 0) {
      const initialEntries = entries.map((action) => ({
        id: action.id,
        is_enabled: action.is_enabled,
        name: action.name,
      }));

      if (!checkboxStates[moduleName]?.length && entries.length) {
        setMultipleCheckboxStates(moduleName, initialEntries);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentModuleEntries.length, moduleName]);

  return (
    <>
      {currentModuleEntries.length === 0 ? (
        <span className="text-center w-full text-slate-500 flex justify-center">
          Empty Permissions
        </span>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 w-full uppercase px-3 py-5 pr-5">
          {currentModuleEntries.map((item) => (
            <CheckboxLabel
              key={item.id}
              valueLabel={item.name}
              label={item.name}
              disabled={isReadOnly}
              checked={item.is_enabled ?? false}
              onCheckedChange={(isChecked) => {
                setCheckboxState(moduleName, {
                  id: item.id,
                  is_enabled: isChecked as boolean,
                  name: item.name,
                });
              }}
            />
          ))}
        </div>
      )}
    </>
  );
};

interface RolePermissionTableProps {
  isReadOnly?: boolean;
}
export function RolePermissionTableScreen({ isReadOnly }: RolePermissionTableProps) {
  const { id } = useParams();
  const { filter, setFilter } = usePermissionManagementStore();
  const {
    setFilter: setFilterAction,
    setRowSelectedEndpoint,
    rowSelectedEndpoint,
  } = useHostActionManagementStore();
  // set the expanded data from parent into child
  const [expandedMap, setExpandedMap] = useState<Map<string, boolean>>(new Map());

  const normalizedId = typeof id === 'string' ? id : String(id);

  const paramsPermission = {
    role_id: normalizedId,
    limit: filter?.size ?? 10,
    sort_order: filter?.sortOrder ?? 'asc',
    page: filter?.page ?? 1,
    search: filter?.search ?? '',
  };

  const { data, isLoading, isRefetching, isError } =
    useFetchRolePermissionManagement<ApiResponse<RoleManagementType[] | []>>(paramsPermission);

  const {
    toggleRowActionsByRowName,
    checkboxStates,
    setMultipleCheckboxStates,
    resetCheckboxStates,
  } = useRoleManagementStore();

  useEffect(() => {
    // reset checkbox every change the id
    resetCheckboxStates();

    // need to init the data checkbox after mounted
    if (data?.success) {
      const response = data.data;
      const dataPermissions = transformModulesToCheckboxes(response, Number(normalizedId));

      const entriesKeyCheckboxes = Object.keys(dataPermissions.checkboxes);
      entriesKeyCheckboxes.forEach((key) => {
        const actions = dataPermissions.checkboxes[key];
        setMultipleCheckboxStates(key, actions);
      });

      // set the data expanded for triggering the row icon clicked
      const initialMap = new Map(data.data.map((row) => [row.module_name, true]));
      setExpandedMap(initialMap);
    }
  }, [data, normalizedId, setMultipleCheckboxStates, resetCheckboxStates]);

  const columns = useMemo(
    () => getColumns(toggleRowActionsByRowName, checkboxStates, expandedMap, isReadOnly),
    [toggleRowActionsByRowName, checkboxStates, expandedMap, isReadOnly],
  );

  const handlePageChange = (newPage: number) => {
    setFilter((prev) => ({
      ...prev,
      page: newPage,
    }));
  };

  useEffect(() => {
    setFilter((prev) => {
      if (prev.page !== 1) {
        return { ...prev, page: 1 };
      }
      return prev;
    });
  }, [setFilter]);

  const normalizedPagination = {
    ...data?.pagination,
    onPageChange: handlePageChange,
  };

  const dataResponse: RoleManagementType[] = data?.data?.length ? data.data : [];

  const toggleExpanded = (moduleName: string) => {
    setExpandedMap((prev) => {
      const newMap = new Map(prev);
      // const current = newMap.get(moduleName) ?? false;
      newMap.set(moduleName, !prev.get(moduleName));
      // newMap.set(moduleName, !current);
      return newMap;
    });
  };

  return (
    <>
      <div className="my-5">
        <PermissionTable
          data={dataResponse}
          columns={columns}
          filter={(table) => (
            <PermissionManagementFilter table={table} totalData={normalizedPagination.total} />
          )}
          isLoading={isLoading}
          isRefetching={isRefetching}
          isError={isError}
          customEmpty={<EmptyData columns={columns} />}
          pagination={normalizedPagination}
          onRowClick={(row) => {
            setRowSelectedEndpoint(row);
            toggleExpanded(row.module_name);
            setFilterAction((prev) => ({ ...prev, endpoint_id: String(row.id) }));
          }}
          cellRowExpand={(row) => <RowExpandedCell row={row} isReadOnly={isReadOnly} />}
          clickedRow={rowSelectedEndpoint as RoleManagementType}
        />
      </div>
    </>
  );
}
