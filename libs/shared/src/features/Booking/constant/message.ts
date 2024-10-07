import { NUMBER } from '@/constants';

const MinCharMessage = (number: number) =>
  `Minimum ${number} characters mandatory.`;

const MaxCharMessage = (number: number) =>
  `Maximum ${number} characters allowed.`;

export const MESSAGE_MODAL_CONTENT = {
  ORDER: 'View Booking',
  RETRY: 'Retry',
  NO_REASON: 'No Reason Found',
};
export const CANCLE_MODAL_CONTENT = {
  title: 'Cancel Booking',
  content: 'Are You sure you want to cancel your booking?',
  no_policy_found: 'Calculated Refund Amount Rs.0',
};
export const REFUND_MODAL_CONTENT = {
  title: 'Raise an Issue',
  content: 'Are You sure you want to raise an issue against this booking?',
};
export const BOOKING_ACTIONS_MODAL_CONTENT = {
  STARTED: {
    title: 'Mark as present',
    content: 'This will mark the user as present for this particular event.',
  },
  COMPLETED: {
    title: 'Mark as present',
    content:
      'This will mark the user as having completed this particular event',
  },
  CANCELLED: {
    title: 'Cancel Booking',
    content: 'Booking Amount: Rs. :bookingAmount',
  },
  GENERATE_CERTIFICATE: {
    title: 'Generate Certificate',
    content: '',
  },
};
export const BOOKING_REFUND_ACTIONS_MODAL_CONTENT = {
  APPROVED: {
    title: 'Are you sure you want to close this issue and issue a refund?',
    content: 'Booking Amount: Rs. :bookingAmount',
  },
  REJECTED: {
    title: 'Are you sure you want to close this request?',
    content: 'Booking Amount: Rs. :bookingAmount',
  },
  CLOSED: {
    title: 'Are you sure you want to close this request?',
    content: 'Booking Amount: Rs. :bookingAmount',
  },
  CLOSED_WITH_REFUND: {
    title: 'Are you sure you want to close this request and issue a refund?',
    content: 'Booking Amount: Rs. :bookingAmount',
  },
};
export const REFUND_MODAL_VALIDATION = {
  MESSAGE: {
    REQUIRED: 'Message is Required',
    MIN: 'Message length must be at least 10',
    MAX: 'Message length must be at most 250',
  },
  PERCENTAGE: {
    REQUIRED: 'Percentage is Required',
    MIN: 'Percentage must be at least 1',
    MAX: 'Percentage cannot more than 100',
    NUMBER: 'Percentage must be a number',
    INTEGER: 'Percentage cannot be in decimal',
  },
};

export const BOOKING_VALIDATION_MESSAGE = {
  EMAIL: { REQUIRED: 'Email is mandatory.', INVALID: 'Invalid email address.' },
  PHONE_NUMBER: {
    REQUIRED: 'Phone Number is mandatory.',
    INVALID: 'Invalid Phone Number.',
  },
  ID: {
    INVALID_ID: 'Invalid ID.',
    REQUIRED: 'id is mandatory.',
  },
  PRICE: {
    REQUIRED: 'price is mandatory.',
    MIN: 'Price Should be valid',
  },
  NAME: {
    REQUIRED: 'name is mandatory.',
    MIN: 'Name Should be valid',
  },
  PRODUCT_SLUG: {
    REQUIRED: 'Product slug is required.',
  },
  PRODUCT_QUANTITY: {
    REQUIRED: 'Product quantity is required.',
    MIN: 'Minimum should be 1.',
  },
  COMMENT: {
    MIN: 'Minimum length should be 10',
    MAX: 'Maximum length could be 500',
  },
  ADDRESS_LINE2: {
    MAX: 'Maximum length could be 500',
    MIN: 'Minimum length should be 10',
  },
  COUNTRY_CODE: {
    REQUIRED: 'Country code is required',
  },
  OPTIONS: {
    REQUIRED: 'Options are required',
  },
  ADDRESS: {
    REQUIRED: 'Address is required',
  },
  CITY: {
    REQUIRED: 'City is required',
  },
  STATE: {
    REQUIRED: 'State is required',
  },
  COUNTRY: {
    REQUIRED: 'Country is required',
  },
  POSTAL_CODE: {
    REQUIRED: 'Postal code is required',
    INVALID: 'Postal code is invalid',
    NOT_MATCHED: 'Postal code is not matched with state',
  },
};
