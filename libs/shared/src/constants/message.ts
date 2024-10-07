import {
  MAX_IMAGES_ALLOWED_TO_UPLOAD,
  MAX_IMAGE_UPLOAD_SIZE,
  MIN_AGE_SIGNUP,
} from './static';

import { NUMBER } from './number';

export const MinCharMessage = (number: number) =>
  `Minimum ${number} characters mandatory`;

export const MaxCharMessage = (number: number) =>
  `Maximum ${number} characters allowed`;

export const INPUT_HOVER_MESSAGE = {
  PASSWORD_PATTERN:
    'Your password must be 8-20 characters long, include both uppercase and lowercase letters, at least one number, and one special character',
};

export const VALIDATION_MESSAGES = {
  COUNTRY_CODE: {
    INVALID: 'Invalid Country Code',
  },
  INVALID_ADDHAR_NUMBER:
    'Invalid Aadhaar number. Please check your entry and try again.',
  CONSENT_IS_REQUIRED: 'Please accept the terms regarding GST.',
  BANK_VALIDATION: {
    YOUR_NAME: { REQUIRED: 'Your name as per bank records is required!' },
    BANK_NAME: {
      MAX: `Maximum 100 charachters is required`,
      MIN: `Minimum 5 charachters is required`,
      REQUIRED: 'Bank name is required!',
    },
    IFSC_CODE: {
      MAX: 'Maximum 20 charachters is required',
      INVALID: 'Invalid IFSC Code',
      REQUIRED: 'Ifsc code is required!',
    },
    ACCOUNT_NUMBER: {
      MAX: 'Maximum 20 charachters is required',
      NAME: 'Bank Account Number',
      INVALID: 'Invalid Bank Account Number.',
      REQUIRED: 'Account number is required!',
    },
    ACCOUNT_HOLDER: {
      MIN: 'Maximum 3 charachters is required',
      MAX: 'Maximum 200 charachters is required',
      NAME: 'Bank Account Holder name',
      REQUIRED: 'Account Holder name is required!',
    },
    ACCOUNT_TYPE: {
      REQUIRED: 'Account Type is required!',
    },
  },
  LOCATION: {
    ADDRESS: {
      REQUIRED: 'Please select address from recomended options',
    },
    NAME: {
      REQUIRED: 'Location name is required',
    },
  },
  COMPANY_ADDRESS: {
    STREET_ADDRESS: {
      REQUIRED: 'StreetAddress is required',
    },
    NAME: {
      REQUIRED: 'Label is required',
      min: 'Min four character is required',
    },
    CITY: {
      REQUIRED: 'City is required',
      min: 'Min two character is required',
    },
    POSTAL_CODE: { REQUIRED: 'Postal Code is required' },
    STATE: {
      REQUIRED: 'State is required',
      min: 'Min two character is required',
    },
  },
  CONTACT_DETAILS: {
    NAME: {
      REQUIRED: 'Name is required',
    },
    EMAIL: {
      REQUIRED: 'Email is required',
    },
    CONTACT_NUMBER: {
      REQUIRED: 'Contact Number is required',
    },
    COUNTRY_CODE: {
      REQUIRED: 'Country Code is required',
    },
  },
  CONCIERGE_REQUEST_FORM_MESSAGES: {
    EMAIL: {
      REQUIRED: 'Email is required',
      INVALID: 'Invalid email address.',
    },
    NAME: {
      REQUIRED: 'Name is required',
    },
    CONTACT_NUMBER: {
      REQUIRED: 'Contact Number is required',
    },
    COUNTRY_CODE: {
      REQUIRED: 'Country Code is required',
    },
    SUBJECT: {
      REQUIRED: 'Subject is required',
    },
    QUERY: {
      REQUIRED: 'Query is required',
    },
  },
  FILENAME: {
    REGEX: 'Invalid File Format',
  },
  MIN: 'Minimum 3 characters mandatory.',
  MAX: 'Maximum 5 characters allowed.',
  GST: 'Maximum 15 characters allowed.',
  AADHAAR: 'Maximum 12 Numbers allowed.',
  FULL_NAME: { REQUIRED: 'Full name is mandatory.' },
  FIRST_NAME: { REQUIRED: 'First name is mandatory.' },
  LAST_NAME: { REQUIRED: 'Last name is mandatory.' },
  EMAIL: {
    REQUIRED: 'Email is mandatory.',
    INVALID: 'Invalid email address.',
    MAX: 'Maximum 150 characters allowed.',
  },
  PHONE: {
    REQUIRED: 'Contact no. is required!',
    INVALID: 'Invalid contact no.',
    MIN: 'Minimum 10 digits are required!',
    VERIFIED: 'Phone Number should be verified!',
    MAX: 'Maximum 10 digits are allowed!',
  },
  MANUAL_KYC: {
    KYCTYPE: { REQUIRED: 'Document type is required' },
    IDNUMBER: { REQUIRED: 'Id Number is Required' },
    ADDRESS: {
      NAME: { REQUIRED: 'Label is Required' },
      STREET_ADDRESS: {
        REQUIRED: 'Street Address is Required',
        MIN: 'Minimum Five Characters is Required',
      },
      CITY: { REQUIRED: 'City is Required' },
      STATE: { REQUIRED: 'State is Required' },
      POSTAL_CODE: { REQUIRED: 'Postal Code is Required' },
      ADDRESS: { REQUIRED: 'Address is Required' },
    },
  },
  PASSWORD: {
    REQUIRED: 'Password is mandatory.',
    PASSWORD_MATCH: 'New password must be different from old password',
    MIN_LENGTH: 'Password must have at least 8 characters.',
    MAX_LENGTH: 'Password should not be greater than 50 characters',
    LOWER_CASE: 'Password must contain at least one lowercase letter',
    UPPER_CASE: 'Password must contain at least one uppercase letter',
    NUMBER: 'Password must contain at least one number',
    SYMBOL_CASE:
      'Password must contain at least one special character (@$!%*?&)',
    FORMAT:
      'Password must include a special symbol (!, *, $, etc.) and at least one number',
    MATCH: 'Confirm New Password must match with New Password',
  },
  DATEOFBIRTH: {
    REQUIRED: 'Date Of Birth is mandatory.',
    MIN_AGE: `Age must be greater than or equal to ${MIN_AGE_SIGNUP} years.`,
  },
  URL: {
    REQUIRED: 'Website URL is required!',
    INVALID: 'Please enter a valid URL',
  },
  INVALIDLOGIN: 'Could not find any account with entered credentials.',
  OLD_PASSWORD: {
    REQUIRED: 'Old Password is mandatory.',
  },
  USERNAME: {
    REQUIRED: 'Username is mandatory.',
  },
  NAME: {
    REQUIRED: 'Name is mandatory.',
  },
  DAYS: {
    REQUIRED: 'Days are mandatory',
  },
  DATE: {
    REQUIRED: 'Date is mandatory',
  },
  STATUS: {
    REQUIRED: 'Status are mandatory',
  },
  ADDONPRICE: {
    REQUIRED: 'AddOnPrice are mandatory',
  },
  ENDDATE: {
    REQUIRED: 'EndDate is mandatory',
  },
  STARTDATE: {
    REQUIRED: 'StartDate is mandatory',
  },
  NEW_PASSWORD: {
    REQUIRED: 'New Password is mandatory.',
    MIN_LENGTH: 'New Password must be at least 8 characters.',
    FORMAT:
      'Password must include a special symbol (!, *, $, etc.) and at least one number. ',
  },
  CONFIRM_PASSWORD: {
    REQUIRED: 'Confirm Password is mandatory.',
    MIN_LENGTH: 'Confirm Password must be at least 8 characters',
    FORMAT:
      'Confirm Password must include a special symbol (!, *, $, etc.) and at least one number. ',
    MATCH: 'New Password and Confirm Password should match.',
  },
  SUPPORT_FORM: {
    SUBJECT: 'Subject is required',
    QUERY: 'Query is required!',
  },
  VENDOR_FORM: {
    COMAPNY_NAME: 'Business name is required!',
    COUNTRY_CODE: 'Country code is required!',
    ORAGANISATION: 'Type of Organization is required!',
  },
  INDUSTRY: 'Working industry is required!',
  DESCRIPTION: {
    MIN: MinCharMessage(NUMBER.TEN),
    MAX: MaxCharMessage(NUMBER.TWO_HUNDRED_FIFTY),
    REQUIRED: 'Description is mandatory.',
  },
};

export const MESSAGES = {
  FORGOT_PASSWORD_SUCCESS:
    'We have sent a recovery password link. Please check your email.',
  FORGOT_PASSWORD_ERROR: 'Error on forgot password',
  MARK_COMPLETE: 'Please confirm if you want to complete this mission.',
  REMOVE_PROFILE: 'Please ensure and then confirm!',
  PROFILE_REMOVED: 'Profile removed',
  REMOVE_COURSE: 'Course Un-assigned',
};

export const VENDOR_VALIDATION_MESSAGE = {
  NAME: {
    MIN: MinCharMessage(NUMBER.FIVE),
    MAX: MaxCharMessage(NUMBER.ONE_HUNDRED),
    REQUIRED: 'Name is mandatory.',
  },
  LOGO: { REQUIRED: 'Logo is Required' },
  DISPLAYNAME: {
    MIN: MinCharMessage(NUMBER.FIVE),
    MAX: MaxCharMessage(NUMBER.ONE_HUNDRED),
    REQUIRED: 'Display name is mandatory.',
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
  FIRSTNAME: {
    MIN: MinCharMessage(NUMBER.FIVE),
    MAX: MaxCharMessage(NUMBER.ONE_HUNDRED),
    REQUIRED: 'First Name is mandatory.',
  },
  LASTNAME: {
    MIN: MinCharMessage(NUMBER.FIVE),
    MAX: MaxCharMessage(NUMBER.ONE_HUNDRED),
    REQUIRED: 'Last Name is mandatory.',
  },
  DESIGNATION: {
    MIN: MinCharMessage(NUMBER.FOUR),
    MAX: MaxCharMessage(NUMBER.TWO_THOUSAND_FIVE_HUNDRED),
    REQUIRED: 'Designation is mandatory.',
  },
  GSTNUMBER: {
    REQUIRED: 'GST Number is mandatory.',
  },
  BUSINESSINDUSTRY: {
    REQUIRED: 'Business Industry is mandatory.',
  },
  CATEGORY_ID: {
    INVALID_ID: 'Invalid category ID.',
    REQUIRED: 'Category is mandatory.',
  },
  COMPANY_ID: {
    INVALID_ID: 'Invalid company ID.',
    REQUIRED: 'Company id is mandatory.',
  },
  TAX_SLAB: {
    REQUIRED: 'Tax Slab is Required',
  },
  TRAINING_IMAGES: {
    GROUP_TAG_MAX_LENGTH: `GroupTag ${MaxCharMessage(NUMBER.TWENTY)}`,
    REQUIRED: 'Mimimum 5 images required.',
    IS_PRIMARY: 'Is primary flag is required.',
    ACTION_TYPE: 'Action type must be from the enum.',
    MIN: 'Minimum 5 images is required.',
    Max: `Maximum ${MAX_IMAGES_ALLOWED_TO_UPLOAD} images allowed.`,
    TITLE_REQUIRED: 'Asset image title required.',
    MAX_BASEPATH: MaxCharMessage(NUMBER.TWO_HUNDRED),
    MAX_FILENAME: MaxCharMessage(NUMBER.TWO_HUNDRED),
    MAX_PUBLIC_URL: MaxCharMessage(NUMBER.FIVE_HUNDRED),
  },
  TITLE_REQUIRED: 'Title is mandatroy required',
  TITLE_MIN_MAX: {
    MIN: MinCharMessage(NUMBER.ONE),
    MAX: MaxCharMessage(NUMBER.TWENTY),
  },
  BOOKING_PRICE: {
    REQUIRED: 'Booking price is mandatory.',
    POSITIVE: 'Booking price is must be greater then 0.',
    MAX: 'Price is too high.',
  },
  BASE_PRICE: {
    REQUIRED: 'Base price is mandatory.',
  },
  MINDAYS: {
    REQUIRED: 'Minimum days is mandatory.',
  },
  MAXDAYS: {
    REQUIRED: 'Maximum days is mandatory.',
  },
  LOCATIONS: {
    REQUIRED: 'Locations is mandatory.',
  },
  TURN_AROUND: {
    REQUIRED: 'Turn around Time is mandatory.',
  },
  START_DATE: {
    REQUIRED: 'Start date is mandatory.',
  },
  START_TIME: {
    REQUIRED: 'Start time is mandatory.',
  },
  END_DATE: {
    REQUIRED: 'End date is mandatory.',
  },
  END_TIME: {
    REQUIRED: 'End time is mandatory.',
  },
  QUANTITY: {
    REQUIRED: 'Quantity is mandatory.',
    MAX: 'Maximum allowed Quanity is 500.',
    MIN: 'Minimum 1 Quantity is required.',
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
    FILE: {
      REQUIRED: 'File is Required',
    },
  },
  LOCATION_REQUIRED: {
    REQUIRED: 'Location required!',
  },
  REFUND_POLICY: {
    DAYS: {
      REQUIRED: 'Days is required',
      MAX: 'Maximum value is 15 days',
      MIN: 'Manimum value is 0 days',
    },
    HOURS: {
      REQUIRED: 'Hours is required',
      MIN: 'Minimum value is 0 hours',
      MAX: 'Maximum value is 23 hours',
    },
    PERCENTAGE: {
      REQUIRED: 'Percentage is required',
      MIN: 'Minimum Percentage is 1%',
      MAX: 'Maximum Percentage is 100%',
    },
    REMARKS: {
      REQUIRED: 'Remark is required',
      MIN: 'Minimum 3 characters allowed',
      MAX: 'Maximum 100 characters allowed',
    },
  },
};

export const REFUND_HIGHLIGHT_MESSAGE =
  'Please note that for bulk bookings (more than one ticket), partial cancellations are not allowed. All tickets in a bulk booking must be canceled together.';
export const MODAL_MESSAGES = {
  EMAIL_VERIFY: 'Account successfully verified!',
};

export const BANK_VERIFICATION_MESAGE = {
  verify: 'Bank account verified successfully.',
  added: 'Bank account added successfully.',
  updated: 'Bank account updated successfully.',
  delete: 'Bank account deleted successfully',
};

export const AddImageHoverText = `Click here to add an image. 
      Preffered formats: PNG | JPG |JPEG | HEIF | HEIC | WEBP | SVG | AVIF | GIF. 
      Maximum file size: ${MAX_IMAGE_UPLOAD_SIZE}MB.`;
