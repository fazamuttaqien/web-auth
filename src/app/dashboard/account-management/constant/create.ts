export const ACCOUNT_ADD_PAGE = {
  HEADER: {
    title: 'Add Account Management',
    desc: `Provide information about the account name and password, and choose a hostname so that it can be accessed by the user.`,
  },
  NAV: {
    buttonLabel: 'Back',
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Account Management', href: '/dashboard/account-management' },
      { label: 'Add Account Management' },
    ],
    routerPath: '/dashboard/account-management',
  },
  FORM: {
    HEADER: {
      title: 'Account Information',
      desc: 'Enter the basic information about the account you want to add.',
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
