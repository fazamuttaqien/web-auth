import '@tanstack/react-table';

declare module '@tanstack/react-table' {
  // extend the columnMeta for global instance property
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<_TData extends object, _TValue> {
    className?: string;

    // Add other custom meta properties here if needed
  }
}
