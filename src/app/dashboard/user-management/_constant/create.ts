export const USER_ADD_PAGE = {
  HEADER: {
    title: 'Add User Information',
    desc: `Enter the basic information about the user you want to add.`,
  },
  NAV: {
    buttonLabel: 'Back',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'user Management', href: '/dashboard/user-management' },
      { label: 'Add User Management' },
    ],
    routerPath: '/dashboard/user-management',
  },
  ERROR_TEXT: 'Failed to fetch user data. Please try again later.',
};
