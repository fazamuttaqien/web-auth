import { CustomColumnDef, HostActionType } from '@/types/type';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/atoms/dropdown-menu';
import { Button } from '@/components/atoms/button';
import { MoreHorizontal } from 'lucide-react';
import { BadgeMethod } from '../../badge-method';

export const getColumns = (
  onEditClick?: (row: HostActionType) => void,
  onDeleteClick?: (row: HostActionType) => void,
): CustomColumnDef<HostActionType, unknown>[] => [
  {
    id: 'method',
    accessorKey: 'method',
    header: 'Method',
    cell: ({ row }) => <BadgeMethod value={row.getValue('method')} />,
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Action Name',
    headClassName: 'w-[480px]',
    cell: ({ row }) => <div>{row.getValue('name')}</div>,
  },
  {
    id: 'actions',
    enableHiding: false,
    header: () => <div className="text-left">Action</div>,
    cell: ({ row }) => {
      const rowData = row.original as HostActionType;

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

            <DropdownMenuItem onSelect={handleDeleteClick} className="text-destructive">
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
