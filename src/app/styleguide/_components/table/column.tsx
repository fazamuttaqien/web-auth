import { Badge } from '@/components/atoms/badge';
import { Button } from '@/components/atoms/button';
import { Checkbox } from '@/components/atoms/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/atoms/dropdown-menu';
import { CustomColumnDef, serviceType } from '@/types/type';
import { MoreHorizontal } from 'lucide-react';

export const columns: CustomColumnDef<serviceType, unknown>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    id: 'number',
    header: 'No.',
    cell: ({ row }) => <span className="ml-2">{row.index + 1}.</span>,
  },
  {
    accessorKey: 'name',
    header: 'Name',
    headClassName: 'w-full',
    cell: ({ row }) => <div className="capitalize">{row.getValue('name')}</div>,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    size: 150,
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      const isActive = status === 'active_gan';

      return (
        <div className="mr-5">
          <Badge label={status} variant={isActive ? 'success' : 'danger'} />
        </div>
      );
    },
  },
  {
    id: 'actions',
    enableHiding: false,
    header: () => <div className="text-left">Action</div>,
    cell: ({}) => {
      return (
        <div className="inline-flex justify-start gap-3">
          <Button>Open Stream</Button>
          <Button variant="danger">Terminate</Button>
          <Button variant="info">Edit</Button>
        </div>
      );
    },
  },
  {
    id: 'actions_2',
    enableHiding: false,
    header: () => <div className="text-left">Action 2</div>,
    cell: ({ row }) => {
      const services = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(services.id)}>
              Copy payment ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View Services</DropdownMenuItem>
            <DropdownMenuItem>View payment details</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
