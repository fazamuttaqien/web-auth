export const ROLE_LIST_PAGE = {
  HEADER: {
    title: 'Role Management',
    desc: `Role management based on hosts available on the system.`,
  },
  TABLE: {
    title: 'Role Data',
    desc: 'Role information and host held',
  },
  MODAL: {
    DELETE: {
      title: 'Confirm Deletion',
      desc: `You're about to permanently remove this role. Do you want to continue?`,
    },
  },
  TOAST: {
    DELETE: {
      SUCCESS: {
        title: 'Deleted Successfully',
        description: 'The role and its related data have been removed.',
      },
      ERROR: {
        title: 'Failed to Delete Role',
        description: 'An error occurred while deleting the role. Please try again.',
      },
    },
  },

  ERROR_TEXT: 'Failed to fetch role data. Please try again later.',
};
