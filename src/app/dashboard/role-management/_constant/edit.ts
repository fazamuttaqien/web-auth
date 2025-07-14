export const ROLE_EDIT_PAGE = {
  HEADER: {
    title: 'Edit Role Information',
    desc: `Enter the basic information about the role you want to edit.`,
  },
  ENDPOINT: {
    title: 'Endpoints Permission',
    desc: `Set the permissions you want to assign to this role.`,
  },
  NAV: {
    buttonLabel: 'Back',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'role Management', href: '/dashboard/role-management' },
      { label: 'Edit Role Management' },
    ],
    routerPath: '/dashboard/role-management',
  },
  ERROR_TEXT: 'Failed to fetch role data. Please try again later.',
  MODAL: {
    CONFIRM: {
      title: 'Update Confirmation',
      desc: `Saving this change will override previous change.`,
    },
  },
  TOAST: {
    UPDATE: {
      SUCCESS: {
        title: 'Permissions updated successfully',
        description: 'The Permissions has been updated successfully.',
      },
      ERROR: {
        title: 'Failed to update permissions',
        description: 'An error occurred while updating the permissions. Please try again.',
      },
    },
  },
};
