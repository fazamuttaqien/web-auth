export const ROLE_VIEW_PAGE = {
  HEADER: {
    title: 'Detail role Information',
    desc: `Basic information about the role you want to view.`,
  },
  NAV: {
    buttonLabel: 'Back',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'role Management', href: '/dashboard/role-management' },
      { label: 'Detail role Management' },
    ],
    routerPath: '/dashboard/role-management',
  },
  ERROR_TEXT: 'Failed to fetch role data. Please try again later.',
};
