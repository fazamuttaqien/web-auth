'use client';
import { Button } from '@/components/atoms/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/atoms/dropdown-menu';
import { CustomColumnDef, RoleManagementType } from '@/types/type';
import { MoreHorizontal } from 'lucide-react';
import Link from 'next/link';

export const getColumns = (
  onDeleteClick?: (row: RoleManagementType) => void,
): CustomColumnDef<RoleManagementType, unknown>[] => [
  {
    id: 'number',
    header: 'No.',
    cell: ({ row, table }) => {
      const currentPage = table.getState().pagination.pageIndex;
      const pageSize = table.getState().pagination.pageSize;
      return <span className="ml-2">{currentPage * pageSize + row.index + 1}.</span>;
    },
  },
  {
    accessorKey: 'name',
    header: 'Role Name',
    headClassName: 'w-full',
    cell: ({ row }) => <div className="capitalize truncate max-w-xs">{row.getValue('name')}</div>,
  },
  {
    id: 'actions',
    enableHiding: false,
    header: () => <div className="text-left">Action</div>,
    cell: ({ row }) => {
      const rowData = row.original as RoleManagementType;
      const hrefLink = `/dashboard/role-management`;

      const handleDeleteClick = () => {
        if (onDeleteClick) {
          setTimeout(() => {
            onDeleteClick(rowData);
          }, 200); //delay to let DropdownMenu unmount cleanly
        }
      };
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`${hrefLink}/detail/${rowData.id}`}>Detail</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`${hrefLink}/edit/${rowData.id}`}>Edit</Link>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive" onClick={handleDeleteClick}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
