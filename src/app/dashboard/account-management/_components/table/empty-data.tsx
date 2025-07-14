import { TableCell } from '@/components/organisms/table';
import { AccountType, CustomColumnDef } from '@/types/type';

export default function EmptyData({
  columns,
}: {
  columns: CustomColumnDef<AccountType, unknown>[];
}) {
  return (
    <TableCell colSpan={columns.length} className="h-52 text-center">
      <div className="flex flex-col">
        <h4 className="text-lg font-semibold">Account Data</h4>
        <p className="text-sm text-muted-foreground">There is no registered account data yet</p>
      </div>
    </TableCell>
  );
}
