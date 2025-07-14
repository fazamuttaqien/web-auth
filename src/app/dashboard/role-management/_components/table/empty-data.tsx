import { TableCell } from '@/components/organisms/table';
import { CustomColumnDef, RoleManagementType } from '@/types/type';

interface IEmptyData {
  columns: CustomColumnDef<RoleManagementType, unknown>[];
  isSelectedHost?: boolean;
}
export default function EmptyData({ columns, isSelectedHost }: IEmptyData) {
  return (
    <TableCell colSpan={columns.length} className="h-52 text-center">
      <div className="flex flex-col">
        <h4 className="text-lg font-semibold">Role Management Data</h4>
        <p className="text-sm text-muted-foreground">
          There is no registered role management data yet.
          <br />
          {isSelectedHost ? 'Please Select Host name first' : ''}
        </p>
      </div>
    </TableCell>
  );
}
