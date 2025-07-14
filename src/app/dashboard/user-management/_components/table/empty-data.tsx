import { TableCell } from '@/components/organisms/table';
import { CustomColumnDef, UserType } from '@/types/type';

interface IEmptyData {
  columns: CustomColumnDef<UserType, unknown>[];
}
export default function EmptyData({ columns }: IEmptyData) {
  return (
    <TableCell colSpan={columns.length} className="h-52 text-center">
      <div className="flex flex-col">
        <h4 className="text-lg font-semibold">User Data</h4>
        <p className="text-sm text-muted-foreground">
          There is no registered account data yet.
          <br />
        </p>
      </div>
    </TableCell>
  );
}
