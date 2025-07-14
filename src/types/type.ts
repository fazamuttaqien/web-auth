import { ColumnDef } from '@tanstack/react-table';
import { LinkProps } from '@tanstack/react-router';
import { Dispatch, SetStateAction } from 'react';

export type CustomColumnDef<TData, TValue> = ColumnDef<TData, TValue> & {
  headClassName?: string;
  meta?: {
    //using for the cell row parent row classname
    className?: string;
  };
};

export type PaymentType = {
  id: string;
  amount: number;
  status: 'pending' | 'processing' | 'success' | 'failed';
  email: string;
};

export interface NavigationItem {
  name: string;
  pathname: string;
  link: string;
}

export type fieldConfig = {
  label: string;
  name: string;
  type: 'text' | 'select' | 'date';
  required?: boolean;
  value?: string;
};

// export interface NavItem {
//   title: string;
//   href?: string;
//   disabled?: boolean;
//   external?: boolean;
//   icon?: keyof typeof Icons;
//   label?: string;
//   description?: string;
// }

export interface BaseNavItem {
  title: string;
  badge?: string;
  icon?: React.ElementType;
  type?: string;
}

export type NavLink = BaseNavItem & {
  url: LinkProps['to'];
  items?: never;
};

export type NavCollapsible = BaseNavItem & {
  items: (BaseNavItem & { url: LinkProps['to'] })[];
  url?: never;
};

export type NavItem = NavCollapsible | NavLink;

export interface NavGroup {
  title: string;
  type?: string;
  items: NavItem[];
}

interface User {
  name: string;
  email: string;
  avatar: string;
}
export interface SidebarData {
  user: User;
  // teams: Team[]
  navGroups: NavGroup[];
}

export type serviceType = {
  id: string;
  name: string;
  status: 'active_nice' | 'inactive';
};

export interface Pagination {
  total: number;
  page: number;
  size: number;
  prev: number;
  next: number;
  total_page: number;
  [key: string]: unknown;
}

// export interface ApiResponse extends AxiosResponse {
//   pagination?: Pagination | undefined;
//   success: boolean;
//   message: string;
//   [key: string]: unknown;
// }

export type InstanceApiType = 'common' | 'auth';
export type ParamsType = Record<string, string | number | boolean | undefined | null>;

export type AccountType = {
  id: number | string;
  created_at: string;
  updated_at: string;
  deleted_at: string;
  username?: string;
};

export type HostManagementType = {
  id: number | string;
  created_at: string;
  updated_at: string;
  deleted_at: string;
  value: string;
  name: string;
};

export type CheckboxEntry = {
  id: number;
  is_enabled: boolean;
  name: string;
};

export type RoleManagementType = {
  id: number | string;
  created_at: string;
  updated_at: string;
  deleted_at: string;
  host_id: string | number;
  host_name: string;
  description: string;
  name: string;
  module_name: string;
  actions: CheckboxEntry[];
};

export type RoleUserType = {
  host_id: number;
  host_name: string;
  id: number;
  name: string;
};
export type UserType = {
  id: number;
  created_at: string;
  updated_at: string;
  deleted_at: string;
  username: string;
  email: string;
  role_id: number[];
  last_login: string;
  is_online: boolean;
  role: RoleUserType[];
};

export type HostMenuType = {
  created_at: string;
  deleted_at: string;
  host_id: string | number;
  id: string | number;
  name: string;
  updated_at: string;
};

export type HostEndpointType = {
  created_at: string;
  deleted_at: string;
  module_id: string | number;
  id: string | number;
  updated_at: string;
  value: string;
};

export type HostActionType = {
  method: string;
  name: string;
  created_at: string;
  deleted_at: string;
  module_id: string | number;
  id: string | number;
  endpoint_id: string;
};

export type LogActivityType = {
  username: string;
  id: string | number;
};

export type LogActivityModelType =
  | 'USER'
  | 'ROLE'
  | 'PERMISSION'
  | 'MODULE'
  | 'HOST'
  | 'ENDPOINT'
  | 'ADMIN'
  | 'ACTION';

export type RequestExportSortType =
  | 'start_date'
  | 'end_date'
  | 'file_type'
  | 'file_format'
  | 'status'
  | 'username';

export type RequestExportType = {
  id: string | number;
  start_date: string;
  end_date: string;
  file_type: string;
  file_format: string;
  status: string;
  username: string;
  filename: string;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  pagination?: PaginationType;
};

export type PaginationType = {
  total?: number;
  page?: number;
  limit?: number;
  total_page?: number;
  to?: number;
  from?: number;
  onPageChange?: (newPage: number) => void;
  size?: number;
  offset?: number;
  prev?: number;
  next?: number;
};

export type SetState<T> = Dispatch<SetStateAction<T>>;

export type SelectOption = {
  value: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
};

export type MethodType = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
