import { CustomColumnDef, HostManagementType } from '@/types/type';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/atoms/dropdown-menu';
import { Button } from '@/components/atoms/button';
import { MoreHorizontal } from 'lucide-react';
import Link from 'next/link';

export const getColumns = (
  onEditClick?: (row: HostManagementType) => void,
  onDeleteClick?: (row: HostManagementType) => void,
): CustomColumnDef<HostManagementType, unknown>[] => [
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
    id: 'name',
    accessorKey: 'name',
    header: 'Host Name',
    headClassName: 'w-[480px]',
    cell: ({ row }) => <div>{row.getValue('name')}</div>,
  },
  {
    id: 'value',
    accessorKey: 'value',
    header: 'Host URL',
    cell: ({ row }) => <div>{row.getValue('value')}</div>,
  },
  {
    id: 'created_at',
    accessorKey: 'created_at',
    header: 'Created Time',
    cell: ({ row }) => <div>{row.getValue('created_at')}</div>,
  },
  {
    id: 'updated_at',
    accessorKey: 'updated_at',
    header: 'Last Modified',
    cell: ({ row }) => <div>{row.getValue('updated_at')}</div>,
  },
  {
    id: 'actions',
    enableHiding: false,
    header: () => <div className="text-left">Action</div>,
    cell: ({ row }) => {
      const rowData = row.original as HostManagementType;

      const hrefLinkDetailMenu = `/dashboard/host-management/${rowData.id}/host-menu`;

      const handleEditClick = () => {
        if (onEditClick) {
          setTimeout(() => {
            onEditClick(rowData);
          }, 200); //delay to let DropdownMenu unmount cleanly
        }
      };

      const handleDeleteClick = () => {
        if (onDeleteClick) {
          setTimeout(() => {
            onDeleteClick(rowData);
          }, 200);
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
            <DropdownMenuItem onSelect={handleEditClick}>Edit</DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={hrefLinkDetailMenu}>Detail</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={handleDeleteClick} className="text-destructive">
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
