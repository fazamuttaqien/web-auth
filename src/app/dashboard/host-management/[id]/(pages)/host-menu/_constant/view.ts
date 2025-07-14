export const HOST_MENU_PAGE = {
  HEADER: {
    title: 'Host Information',
    desc: `Essential configuration details for this host`,
  },
  NAV: {
    buttonLabel: 'Back',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Host Management', href: '/dashboard/host-management' },
      { label: 'Host Menu' },
    ],
    routerPath: '/dashboard/host-management',
  },
  TABLE: {
    title: 'Host Menu',
    desc: 'List of menus available on your host.',
  },
  FORM: {
    HEADER: {
      title: 'Host Information',
      desc: 'Essential configuration details for this host.',
    },
    TOAST: {
      SUCCESS: {
        title: 'Account Added Successfully',
        description: 'The account has been added successfully.',
      },
      ERROR: {
        title: 'Failed to Add Account',
        description: 'There was an error adding the account. Please try again.',
      },
    },
  },
};
