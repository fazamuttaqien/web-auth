export const ACCOUNT_LIST_PAGE = {
  HEADER: {
    title: 'Account Management',
    desc: `Account Management based on //hosts// available on the system.`,
  },
  TABLE: {
    title: 'Account Data',
    desc: 'Account information and roles held',
  },
  MODAL: {
    DELETE: {
      title: 'Confirm Deletion',
      desc: `You're about to permanently remove this account. Do you want to continue?`,
    },
  },
  TOAST: {
    DELETE: {
      SUCCESS: {
        title: 'Deleted Successfully',
        description: 'The account and its related data have been removed.',
      },
      ERROR: {
        title: 'Failed to Delete Account',
        description: 'An error occurred while deleting the account. Please try again.',
      },
    },
  },
  ERROR_TEXT: 'Failed to fetch account data. Please try again later.',
};
