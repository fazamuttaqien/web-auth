export const HOST_ENDPOINT_PAGE = {
  HEADER: {
    title: 'Host Information',
    desc: `Essential configuration details for this host`,
  },
  NAV: {
    buttonLabel: 'Back',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Host Management', href: '/dashboard/host-management' },
      { label: 'Host Menu', href: '#' },
      { label: 'Host Endpoint' },
    ],
    routerPath: '/dashboard/host-management',
  },
  TABLE: {
    title: 'Endpoints',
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

export const HOST_ACTION_PAGE = {
  TABLE: {
    title: 'Action',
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
