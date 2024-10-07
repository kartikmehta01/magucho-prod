enum EDashboardLabels {
  BOOKINGS_COUNT = 'Bookings Count',
  TOTAL_BOOKING_AMOUNT = 'Total Booking Amount',
  EXPERIENCES_COUNT = 'Experiences Count',
  TRAININGS_COUNT = 'Trainings Count',
  ISSUES_COUNT = 'Issues Count',
  COMAPNIES_COUNT = 'Approved Companies Count',
  USERS_COUNT = 'Users Count',
}
export interface DashboardItem {
  label: EDashboardLabels;
  value: number | string;
}
export interface EDashboardOptions {
  [EDashboardLabels.BOOKINGS_COUNT]: {
    label: string;
    symbol?: string;
  };
  [EDashboardLabels.EXPERIENCES_COUNT]: {
    label: string;
    symbol?: string;
  };
  [EDashboardLabels.ISSUES_COUNT]: {
    label: string;
    symbol?: string;
  };
  [EDashboardLabels.TOTAL_BOOKING_AMOUNT]: {
    label: string;
    symbol?: string;
  };
  [EDashboardLabels.TRAININGS_COUNT]: {
    label: string;
    symbol?: string;
  };
  [EDashboardLabels.USERS_COUNT]: {
    label: string;
    symbol?: string;
  };
  [EDashboardLabels.COMAPNIES_COUNT]: {
    label: string;
    symbol?: string;
  };
}
export const DashboardLabels: EDashboardOptions = {
  'Bookings Count': {
    label: 'Total Bookings',
  },
  'Total Booking Amount': {
    label: 'Total Bookings Amount',
    symbol: '₹',
  },
  'Experiences Count': {
    label: 'Published Experiences',
  },
  'Trainings Count': {
    label: 'Published Trainings',
  },
  'Issues Count': {
    label: 'Open Issues and Disputes',
  },
  'Approved Companies Count': {
    label: 'Approved Vendors',
  },
  'Users Count': {
    label: 'Users',
  },
};
