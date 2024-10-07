import { NUMBER } from '@/constants';

const MinCharMessage = (number: number) =>
  `Minimum ${number} characters mandatory.`;

const MaxCharMessage = (number: number) =>
  `Maximum ${number} characters allowed.`;

export const PRICE_OPTION_VALIDATION_MESSAGE = {
  ID: {
    INVALID_ID: 'Invalid ID.',
    REQUIRED: 'id is mandatory.',
  },
  PRICE: {
    REQUIRED: 'price is mandatory.',
    MIN: 'Price Should be valid',
    IS_ACTIVE: 'Activity status is mandatory.',
  },
};

export const SCHEDULE_TYPE_VALIDATION_MESSAGE = {
  IS_MULTIDAY: {
    REQUIRED: 'Schedule type is mandatory.',
  },
  IS_RECURRING: {
    REQUIRED: 'Recurring is mandatory.',
    MIN: 'Recurring Should be valid',
  },
  DURATION: {
    MIN: 'Duration Should be valid',
  },
  START_DATE: {
    MIN: 'Start date must be greater',
  },
  END_DATE: {
    MIN: 'End date must be greater',
  },
  RANGE: {
    INVALID: 'Range is invalid',
    DURATION: 'Duration must be',
  },
};

export const PRICE_OPTION_CONTENT = {
  EDIT: {
    title: 'Save Changes',
    content: 'Are you sure you want to save changes?',
  },
  DELETE: {
    title: 'Delete',
    content: 'Are you sure you want to delete?',
  },
};

export const SLOT_OPTION_VALIDATION_MESSAGE = {
  NAME: {
    MIN: MinCharMessage(NUMBER.THREE),
    MAX: MaxCharMessage(NUMBER.ONE_HUNDRED),
    REQUIRED: 'Name is mandatory.',
  },
  DESCRIPTION: {
    MIN: MinCharMessage(NUMBER.TEN),
    MAX: MaxCharMessage(NUMBER.TWO_THOUSAND_FIVE_HUNDRED),
    REQUIRED: 'Description is mandatory.',
  },
  CATEGORY_ID: {
    INVALID_ID: 'Invalid category ID.',
    REQUIRED: 'Category id is mandatory.',
  },
  isDefault: {
    REQUIRED: 'Is default is mandatory.',
  },
  QUANTITY: {
    REQUIRED: 'quantity is mandatory.',
    MIN: 'quantity must be positive',
  },
  START_TIME: {
    REQUIRED: 'Start Time is required.',
    INVALID_DATE: 'Invalid start Time.',
  },
  END_TIME: {
    REQUIRED: 'End Time is required.',
    INVALID_DATE: 'Invalid end Time.',
    WRONG: 'End time must be greater than start time.',
  },
};

export const SLOT_OPTION_CONTENT = {
  EDIT: {
    title: 'Save Changes',
    content: 'Are you sure you want to save changes?',
  },
  DELETE: {
    title: 'Delete',
    content: 'Are you sure you want to delete?',
  },
};
