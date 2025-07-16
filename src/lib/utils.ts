import { Action, CheckboxStates } from '@/types/permission.type';
import { RoleManagementType } from '@/types/type';
import { AxiosError } from 'axios';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, parseISO, parse } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { id } from 'date-fns/locale';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const isObject = (data: Record<string, unknown>) => {
  return Object.prototype.toString.call(data) === '[object Object]';
};

/**
 *
 * @param payload - contains an object with values form key and value input
 * @returns - convert the key and value into one data object
 */
export const parseObjectToValueForm = (
  payload: Record<string, unknown>,
): Record<string, unknown> => {
  const result: Record<string, unknown> = {};
  const entries = Object.entries(payload);
  const iterator = entries[Symbol.iterator]();

  let current: IteratorResult<[string, unknown]>;
  let next: IteratorResult<[string, unknown]>;

  while (!(current = iterator.next()).done && !(next = iterator.next()).done) {
    result[current.value[1] as string] = next.value[1];
  }

  return result;
};

function hasAnySpaces(str: string): boolean {
  return str.trim() === '' || /\s/.test(str);
}

export const formatValueSearch = (search: string) => {
  const hasSpaces = hasAnySpaces(search);
  const hasNumbers = /\d/.test(search);

  if (hasSpaces && !hasNumbers) {
    return search.replace(/\s+/g, '_').toLowerCase();
  }
  return search.trim();
};

export function transformModulesToCheckboxes(
  modules: RoleManagementType[],
  roleId: number,
): CheckboxStates {
  const result: CheckboxStates = { checkboxes: {} };

  modules.forEach((module) => {
    const uniqueActionsMap = new Map<number, Action>();

    if (!module.actions.length) return [];

    module.actions.forEach((action) => {
      if (!uniqueActionsMap.has(action.id)) {
        uniqueActionsMap.set(action.id, action);
      }
    });

    result.checkboxes[module.module_name] = Array.from(uniqueActionsMap.values()).map((action) => ({
      id: action.id,
      role_id: roleId,
      is_enabled: action.is_enabled,
      name: action.name,
    }));
  });

  return result;
}

export function extractErrorMessage(error: unknown): string {
  if (
    error &&
    typeof error === 'object' &&
    'isAxiosError' in error &&
    (error as AxiosError).isAxiosError
  ) {
    const axiosError = error as AxiosError<{ message?: string }>;
    return axiosError.response?.data?.message || axiosError.message || 'Unknown server error';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred';
}

export function formatDate(dateStr: string): string {
  let parsedDate;

  if (dateStr.includes('T')) {
    parsedDate = parseISO(dateStr);
  } else {
    parsedDate = parse(dateStr, 'yyyy-MM-dd HH:mm:ss', new Date());
  }
  return format(parsedDate, `dd-MM-yyyy, HH:mm:ss`);
}

export const formatDateLog = (date: Date): string => format(date, 'yyyy-MM-dd');

export const normalizeLink = (raw: string) => {
  let url = raw.trim().replace(/^\/+/, '');
  try {
    const parsed = new URL(url);
    const tunnelHost = window.location.host;
    if (parsed.hostname === tunnelHost) {
      const parts = parsed.pathname.split('/').filter(Boolean);
      const realDomain = parts.shift();
      if (realDomain && realDomain.includes('.')) {
        const rest = parts.join('/');
        return `https://${realDomain}/${rest}`;
      }
    }
    // if not our tunnel host, just return the absolute href
    return parsed.href;
  } catch {
    // if not absoulte url
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }
    return url;
  }
};

export const convertFileName = (filename: string): string | null => {
  return filename ? filename.split('/').pop() || null : null;
};

export function convertDateStringToGMT7(dateStr: string, separator: '/' | '-' = '/'): string {
  const parts = dateStr.split(' - ');
  if (parts.length !== 2) {
    return dateStr;
  }
  const datePart = parts[0]; // "11/07/2025"
  const timePart = parts[1]; // "03:48:23"

  const dateComponents = datePart.split('/'); // ["11", "07", "2025"]
  const timeComponents = timePart.split(':'); // ["03", "48", "23"]

  if (dateComponents.length !== 3 || timeComponents.length !== 3) {
    return dateStr; // Format tidak valid
  }

  const day = parseInt(dateComponents[0], 10);
  const month = parseInt(dateComponents[1], 10);
  const year = parseInt(dateComponents[2], 10);
  const hour = parseInt(timeComponents[0], 10);
  const minute = parseInt(timeComponents[1], 10);
  const second = parseInt(timeComponents[2], 10);

  const utcDate = new Date(Date.UTC(year, month - 1, day, hour, minute, second));

  const timeZone = 'Asia/Jakarta';
  const zonedDate = toZonedTime(utcDate, timeZone);

  return format(zonedDate, `d${separator}MM${separator}y - HH:mm:ss`, {
    locale: id,
  });
}
