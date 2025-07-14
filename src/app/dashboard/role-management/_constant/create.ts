export const ROLE_ADD_PAGE = {
  HEADER: {
    title: 'Add Role Information',
    desc: `Create a new role with specific permissions for accessing host endpoints.`,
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
      { label: 'Add Role Management' },
    ],
    routerPath: '/dashboard/role-management',
  },
  ERROR_TEXT: 'Failed to fetch role data. Please try again later.',
  MODAL: {
    CONFIRM: {
      title: 'New Role Confirmation',
      desc: `You can modify these permissions later through the role management dashboard`,
    },
  },
};
