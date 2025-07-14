import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/atoms/dropdown-menu';
import { Input } from '@/components/atoms/input';
import { Table } from '@tanstack/react-table';
import { Button } from '@/components/atoms/button';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface ServiceFilterProps<TData> {
  table: Table<TData>;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const StyleGuideFilter = <TData, _>({ table }: ServiceFilterProps<TData>) => {
  const [, setFilterStatus] = useState<string | null>('');

  return (
    <>
      <div className="flex items-center justify-between py-4">
        <Input
          placeholder="Filter name..."
          value={(table.getColumn('name')?.getFilterValue() as string) ?? ''}
          onChange={(event) => table.getColumn('name')?.setFilterValue(event.target.value)}
          className="max-w-sm"
        />
        <div className="flex gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="ml-auto">
                Filter by status <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuCheckboxItem
                checked={table.getColumn('status')?.getFilterValue() === 'active_gan'}
                onCheckedChange={(value) => {
                  setFilterStatus(value ? 'active_gan' : null);
                  table.getColumn('status')?.setFilterValue(value ? 'active_gan' : '');
                }}
              >
                Active
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={table.getColumn('status')?.getFilterValue() === 'inactive'}
                onCheckedChange={(value) => {
                  setFilterStatus(value ? 'inactive' : null);
                  table.getColumn('status')?.setFilterValue(value ? 'inactive' : '');
                }}
              >
                Inactive
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="ml-auto">
                Columns <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => {
                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="capitalize"
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) => column.toggleVisibility(!!value)}
                    >
                      {column.id}
                    </DropdownMenuCheckboxItem>
                  );
                })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </>
  );
};

export default StyleGuideFilter;
