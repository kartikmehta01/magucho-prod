import { NUMBER } from '@/constants';

const MinCharMessage = (number: number) =>
  `Minimum ${number} characters mandatory.`;

const MaxCharMessage = (number: number) =>
  `Maximum ${number} characters allowed.`;

export const PRICE_OPTION_VALIDATION_MESSAGE = {
  NAME: {
    MIN: MinCharMessage(NUMBER.FIVE),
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
  updateExistingSlots: {
    REQUIRED: 'Update Existing slot is mandatory.',
  },
  PRICE: {
    REQUIRED: 'price is mandatory.',
    MIN: 'Price cannot be negative or zero',
    POSITIVE: 'Price must be a positive number.',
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
  DISABLE: {
    title: 'Disable',
    content: 'Are you sure you want to disable?',
  },
};

export const SCHEDULE_CONTENT = {
  EDIT: {
    title: 'Save Changes',
    content: 'Are you sure you want to save changes?',
  },
  DELETE: {
    title: 'Delete',
    content: 'Are you sure you want to delete?',
  },
  DISABLE: {
    title: 'Disable',
    content: 'Are you sure you want to disable?',
  },
  ENABLE: {
    title: 'Enable',
    content: 'Are you sure you want to enable?',
  },
  WAITLIST: {
    title: 'Waitlist',
    content: '',
  },
  CLEARALL: {
    title: 'Reset Upcoming',
    content: 'Are you sure you want to Reset future calender?',
  },
};
