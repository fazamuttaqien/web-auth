import { TableCell } from '@/components/organisms/table';
import { CustomColumnDef, RoleManagementType } from '@/types/type';

interface IEmptyData {
  columns: CustomColumnDef<RoleManagementType, unknown>[];
  // isSelectedHost?: boolean;
}
export default function EmptyData({ columns }: IEmptyData) {
  return (
    <TableCell colSpan={columns.length} className="h-52 text-center">
      <div className="flex flex-col">
        <h4 className="text-lg font-semibold">Permission Data</h4>
        <p className="text-sm text-muted-foreground">
          There is no registered permissions on role data yet.
        </p>
      </div>
    </TableCell>
  );
}
