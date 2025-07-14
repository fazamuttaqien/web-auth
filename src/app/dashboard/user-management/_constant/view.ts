export const USER_VIEW_PAGE = {
  HEADER: {
    title: 'Detail User Information',
    desc: `Basic information about the user you want to view.`,
  },
  NAV: {
    buttonLabel: 'Back',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'User Management', href: '/dashboard/user-management' },
      { label: 'Detail User Management' },
    ],
    routerPath: '/dashboard/user-management',
  },
  ERROR_TEXT: 'Failed to fetch user data. Please try again later.',
};
