export const USER_EDIT_PAGE = {
  HEADER: {
    title: 'Edit User Information',
    desc: `Enter the basic information about the user you want to edit.`,
  },
  NAV: {
    buttonLabel: 'Back',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'User Management', href: '/dashboard/user-management' },
      { label: 'Edit User Management' },
    ],
    routerPath: '/dashboard/user-management',
  },
  ERROR_TEXT: 'Failed to fetch user data. Please try again later.',
  MODAL: {
    CONFIRM: {
      title: 'Update Confirmation',
      desc: `Saving this change will override previous change.`,
    },
  },
};
