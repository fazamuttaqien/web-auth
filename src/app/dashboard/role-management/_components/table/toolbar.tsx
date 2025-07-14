import { AccountType } from '@/types/type';
import { Table } from '@tanstack/react-table';

interface AccountManagementToolbarProps<TData> {
  table: Table<TData>;
}
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const AccountManagementToolbar = <TData extends AccountType>({
  table,
}: AccountManagementToolbarProps<TData>) => {
  const selectedRows = table.getSelectedRowModel().rows.map((row) => row.original.id);

  return (
    <div className="p-3 w-full rounded-xl bg-red-50 border border-red-500 text-black border-dotted">
      <div className="w-full flex justify-between items-center">
        <span>{selectedRows.length} Item Seleceted</span>
        <div className="button flex gap-3">
          <span>button 1</span>
          <span>button 2</span>
        </div>
      </div>
    </div>
  );
};

export default AccountManagementToolbar;
