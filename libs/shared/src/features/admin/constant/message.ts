import { NUMBER } from '@/constants';

const MinCharMessage = (number: number) =>
  `Minimum ${number} characters mandatory.`;

const MaxCharMessage = (number: number) =>
  `Maximum ${number} characters allowed.`;
export const CATEGORY_VALIDATION_MESSAGE = {
  NAME: {
    MIN: MinCharMessage(NUMBER.FIVE),
    MAX: MaxCharMessage(NUMBER.ONE_HUNDRED),
    REQUIRED: 'Name is mandatory.',
  },
  SHORT_DESCRIPTION: {
    MIN: MinCharMessage(NUMBER.TEN),
    MAX: MaxCharMessage(NUMBER.TWO_HUNDRED),
    REQUIRED: 'Short description is mandatory.',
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
  COMPANY_ID: {
    INVALID_ID: 'Invalid company ID.',
    REQUIRED: 'Company id is mandatory.',
  },
  CATEGORY_IMAGES: {
    REQUIRED: 'Category images is mandatory.',
    TITLE_REQUIRED: 'Category title required.',
    MAX_BASEPATH: MaxCharMessage(NUMBER.TWO_HUNDRED),
    MAX_FILENAME: MaxCharMessage(NUMBER.FIFTY),
    MAX_PUBLIC_URL: MaxCharMessage(NUMBER.FIVE_HUNDRED),
  },
  DISPLAY_PRIORITY: {
    MAX: 'Display priority cannot more than 20',
  },
  LOGO: {
    REQUIRED: 'Logo image is mandatory.',
    TITLE_REQUIRED: 'Logo title required.',
    MAX_BASEPATH: MaxCharMessage(NUMBER.TWO_HUNDRED),
    MAX_FILENAME: MaxCharMessage(NUMBER.FIFTY),
    MAX_PUBLIC_URL: MaxCharMessage(NUMBER.FIVE_HUNDRED),
  },
  TITLE_REQUIRED: 'Title is mandatroy required',
  TITLE_MIN_MAX: {
    MIN: MinCharMessage(NUMBER.ONE),
    MAX: MaxCharMessage(NUMBER.TWENTY),
  },
  BOOKING_PRICE: {
    REQUIRED: 'Booking price is mandatory.',
  },
  START_DATE: {
    REQUIRED: 'Start date is mandatory.',
  },
  END_DATE: {
    REQUIRED: 'End date is mandatory.',
  },
  QUANTITY: {
    REQUIRED: 'Quantity is mandatory.',
    MAX: 'Maximum allowed Quanity is 500.',
  },
  STATUS: {
    REQUIRED: 'Status is mandatory.',
  },
  PRIMARY_LOCATION: {
    REQUIRED: 'Primary location is mandatory.',
  },
  DYNAMIC_SECTION: {
    REQUIRED: 'One of the item is required.',
  },
  DOCUMENTS: {
    REQUIRED: 'Document is required!',
    TITLE: {
      REQUIRED: 'Document title is required!',
      MIN: MinCharMessage(NUMBER.THREE),
      MAX: MaxCharMessage(NUMBER.TWO_HUNDRED),
    },
  },
  LOCATION_REQUIRED: {
    REQUIRED: 'Location required!',
  },
};

export const FAQ_VALIDATION_MESSAGE = {
  TITLE: {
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
  FAQ_ID: {
    INVALID_ID: 'Invalid FAQ ID.',
    REQUIRED: 'Faq id is mandatory.',
  },
};
export const CONCIERGE_VALIDATION_MESSAGE = {
  REMARKS: {
    MIN: MinCharMessage(NUMBER.FIVE),
    MAX: MaxCharMessage(NUMBER.ONE_HUNDRED),
    REQUIRED: 'Remark is mandatory.',
  },
  STATUS: {
    REQUIRED: 'Status is required',
  },
};
