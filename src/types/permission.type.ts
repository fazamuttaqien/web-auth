export type Action = {
  id: number;
  name: string;
  is_enabled: boolean;
};

export type CheckboxItem = {
  id: number;
  role_id: number;
  is_enabled: boolean;
  name: string;
};

export type CheckboxStates = {
  checkboxes: Record<string, CheckboxItem[]>;
};
