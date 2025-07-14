import { Button } from '@/components/atoms/button';
// import { Checkbox } from '@/components/atoms/checkbox';
import { AccountType, CustomColumnDef } from '@/types/type';
import { Trash2 } from 'lucide-react';

export const getColumns = (
  onDeleteClick?: (row: AccountType) => void,
): CustomColumnDef<AccountType, unknown>[] => [
  // TODO: if necessary it will uncomment
  // {
  //   id: 'select',
  //   header: ({ table }) => (
  //     <Checkbox
  //       checked={
  //         table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')
  //       }
  //       onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
  //       aria-label="Select all"
  //     />
  //   ),
  //   cell: ({ row }) => (
  //     <Checkbox
  //       checked={row.getIsSelected()}
  //       onCheckedChange={(value) => row.toggleSelected(!!value)}
  //       aria-label="Select row"
  //     />
  //   ),
  //   enableSorting: false,
  //   enableHiding: false,
  // },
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
    accessorKey: 'username',
    header: 'Account Username',
    headClassName: 'w-full',
    cell: ({ row }) => (
      <div className="capitalize truncate max-w-xs" title={row.getValue('username')}>
        {row.getValue('username')}
      </div>
    ),
  },
  {
    id: 'actions',
    enableHiding: false,
    header: () => <div className="text-left">Action</div>,
    cell: ({ row }) => {
      const rowData = row.original as AccountType;
      return (
        <div className="inline-flex justify-start gap-3">
          <Button variant="icon" onClick={() => onDeleteClick && onDeleteClick(rowData)}>
            <Trash2 className="text-destructive" />
          </Button>
        </div>
      );
    },
  },
];
