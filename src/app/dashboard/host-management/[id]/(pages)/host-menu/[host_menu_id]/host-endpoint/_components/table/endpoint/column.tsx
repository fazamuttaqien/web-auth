import { CustomColumnDef, HostEndpointType } from '@/types/type';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/atoms/dropdown-menu';
import { Button } from '@/components/atoms/button';
import { MoreHorizontal } from 'lucide-react';

export const getColumns = (
  onEditClick?: (row: HostEndpointType) => void,
  onDeleteClick?: (row: HostEndpointType) => void,
  hostUrl?: string,
  copyToClipboard?: (text: string, label: string) => void,
): CustomColumnDef<HostEndpointType, unknown>[] => [
  {
    id: 'value',
    accessorKey: 'value',
    header: 'Endpoint Name',
    cell: ({ row }) => <span> {row.getValue('value')}</span>,
    meta: {
      className: 'max-w-[200px] truncate',
    },
  },
  {
    id: 'url',
    accessorKey: 'url',
    header: 'URL',
    cell: ({ row }) => {
      const fullUrl = `${hostUrl}${row.getValue('value')}`;
      return (
        <span
          className="cursor-pointer text-slate-800 font-medium hover:underline"
          onClick={(e) => {
            // for handler parent clicked
            e.stopPropagation();
            e.preventDefault();
            copyToClipboard?.(fullUrl, 'URL');
          }}
        >
          {fullUrl}
        </span>
      );
    },
    meta: {
      className: 'max-w-[300px] truncate',
    },
  },
  {
    id: 'actions',
    enableHiding: false,
    header: () => <div className="text-left">Action</div>,
    cell: ({ row }) => {
      const rowData = row.original as HostEndpointType;
      const handleEditClick = (e: React.MouseEvent<HTMLSpanElement>) => {
        e.stopPropagation();
        if (onEditClick) {
          setTimeout(() => {
            onEditClick(rowData);
          }, 200); // delay to let DropdownMenu unmount cleanly
        }
      };
      const handleDeleteClick = (e: React.MouseEvent<HTMLSpanElement>) => {
        e.stopPropagation();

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
            <DropdownMenuItem onClick={handleEditClick}>Edit</DropdownMenuItem>
            <DropdownMenuItem onClick={handleDeleteClick} className="text-destructive">
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
