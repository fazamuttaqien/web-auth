'use client';
import { Switch } from '@/components/atoms/switch';
import { cn } from '@/lib/utils';
import { CheckboxEntry, CustomColumnDef, RoleManagementType } from '@/types/type';
import { ChevronDown } from 'lucide-react';

export const getColumns = (
  toggleRowActionsByRowName?: (row: RoleManagementType, enabled: boolean) => void,
  checkboxStates?: {
    [moduleName: string]: CheckboxEntry[];
  },
  expandedMap?: Map<string, boolean>,
  isReadOnly?: boolean,
): CustomColumnDef<RoleManagementType, unknown>[] => [
  {
    id: 'expand',
    header: 'No.',
    cell: ({ row }) => {
      const isExpanded = expandedMap?.get(row.original.module_name) ?? false;
      return (
        <span className="ml-2 flex items-center gap-1">
          <ChevronDown
            className={cn(
              'transition-transform duration-200',
              isExpanded ? 'rotate-180' : 'rotate-0',
            )}
          />
        </span>
      );
    },
  },
  {
    accessorKey: 'module_name',
    header: 'Module Name',
    headClassName: 'w-full',
    cell: ({ row }) => (
      <div className="capitalize truncate max-w-xs">{row.getValue('module_name')}</div>
    ),
  },
  {
    id: 'actions',
    enableHiding: true,
    meta: {
      className: 'w-[300px] flex justify-end',
    },
    cell: ({ row }) => {
      const rowData = row.original as RoleManagementType;

      // for ensuring there is  no duplicate actions by Id
      rowData.actions = rowData.actions.filter(
        (action, index, self) => index === self.findIndex((a) => a.id === action.id),
      );

      const isEmptyPermissions = rowData.actions.length === 0;
      const checkboxEntries = checkboxStates?.[rowData.module_name] ?? [];
      const allEnabled =
        checkboxEntries.length > 0 && checkboxEntries.every((entry) => entry.is_enabled);

      return (
        <div className="flex items-center gap-2">
          {isEmptyPermissions ? (
            <span></span>
          ) : (
            <>
              {allEnabled ? 'Disable All' : 'Enable All'}
              <Switch
                variant="primary"
                disabled={isReadOnly}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleRowActionsByRowName?.(rowData, !allEnabled);
                }}
                checked={allEnabled}
              />
            </>
          )}
        </div>
      );
    },
  },
];
