export const HOST_LIST_PAGE = {
  HEADER: {
    title: 'Host Management',
    desc: `Manage and monitor your branch data across all locations.`,
  },
  TABLE: {
    title: 'Host Data',
    desc: 'Host information and host held',
  },
  MODAL: {
    DELETE: {
      title: 'Confirm Deletion',
      desc: `You're about to permanently remove this Host. Do you want to continue?`,
    },
  },
  TOAST: {
    DELETE: {
      SUCCESS: {
        title: 'Deleted Successfully',
        description: 'The Host and its related data have been removed.',
      },
      ERROR: {
        title: 'Failed to Delete Host',
        description: 'An error occurred while deleting the Host. Please try again.',
      },
    },
  },

  ERROR_TEXT: 'Failed to fetch Host data. Please try again later.',
};
