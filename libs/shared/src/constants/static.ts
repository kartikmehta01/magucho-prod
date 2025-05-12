import {
  ADMIN_ENDPOINTS,
  APIS_ENDPOINTS,
  APPLICATION_ENDPOINTS,
  VENDOR_ENDPOINTS,
} from './endpoints';
import {
  ASSIGNMENT,
  BGTOPBANNER,
  CATMANGEMENT,
  CONCIERGEMANAGE,
  DASHBOARD,
  FAQMANAGEMENT,
  MASTERDATA,
  MENTORMANAGE,
  MONEY,
  NETWORK,
  RATINGMANGE,
  REFUND,
  TOPBANNER,
  USERMANGE,
  VENDORMANAGE,
  WORK,
  doc,
  docx,
  pdf,
  unkown,
} from '@/assets/images';
import {
  AssestTypes,
  AssetManagementAction,
  AssetSort,
  FilterTypes,
  StatusManagementAction,
} from '@/types';

import { ErrorMessageType } from '@/features/vendor/ProfileInfo/types';
import { NUMBER } from './number';
import { OptionsProps } from '@/elements/Select';
import { RefundUrlsProps } from '@/features/vendor/types';
import SECTION from '@/assets/images/section.svg';
import { TableActionDescriptor } from '@/components/Table/ActionRenderers';
import moment from 'moment';

export const SUPPORTED_IMAGE_FORMATS = [
  'image/jpeg',
  'image/png',
  'image/jpg',
  'image/JPEG',
  'image/JPG',
  'image/PNG',
];

export const DEFAULT_COMPANY = {
  compnayName: 'Magucho',
  companySlug: '#',
};

export const MAX_IMAGE_UPLOAD_SIZE = 5; //in MB
export const MAX_IMAGES_ALLOWED_TO_UPLOAD = 10; //in MB
export const MAX_FILE_UPLOAD_SIZE = 5; //in MB

export const IMAGE_UPLOAD_SUPPORTED_EXTENSION = [
  'PNG',
  'JPG',
  'JPEG',
  'HEIF',
  'HEIC',
  'WEBP',
  'SVG',
  'AVIF',
  'GIF',
];
export const FILE_UPLOAD_SUPPORTED_EXTENSION = [
  'pdf',
  'doc',
  'docx',
  'txt',
  'odt',
];
export const COMPANY_TYPE_MESSAGE =
  "Upon clicking next on this step the company type will be saved and can't be edited";
export const UNLIST_WARNING_MESSAGE =
  'No further bookings will be accepted for this asset, and existing bookings would remain as it is.';
export const RemarkUrls: RefundUrlsProps = {
  experience: APIS_ENDPOINTS.refundPolicy.refundRemarksExperience,
  training: APIS_ENDPOINTS.refundPolicy.refundRemarksTraining,
  product: APIS_ENDPOINTS.refundPolicy.refundRemarksProduct,
};
export const totalTimeInHours = 360;
export const deleteRefundPolicyUrls: RefundUrlsProps = {
  experience: APIS_ENDPOINTS.refundPolicy.refundUsingId.DELETE.experience,
  training: APIS_ENDPOINTS.refundPolicy.refundUsingId.DELETE.training,
  product: APIS_ENDPOINTS.refundPolicy.refundUsingId.DELETE.product,
};
export const createRefundPolicyUrls: RefundUrlsProps = {
  experience: APIS_ENDPOINTS.refundPolicy.refundUsingId.CREATE.experience,
  training: APIS_ENDPOINTS.refundPolicy.refundUsingId.CREATE.training,
  product: APIS_ENDPOINTS.refundPolicy.refundUsingId.CREATE.product,
};
export const PlatformFilterMinDate = moment()
  .subtract(6, 'months')
  .format('YYYY-MM-DD');
export const AllSortFilters = [
  { value: AssetSort.NEWEST_ARRIVAL, label: 'Newest Arrivals' },
  { value: AssetSort.NAME_ASCENDING, label: 'Name Ascending' },
  { value: AssetSort.NAME_DESCENDING, label: 'Name Descending' },
  { value: AssetSort.POPULARITY, label: 'Avg. Customer Review' },
  { value: AssetSort.PRICE_HIGH_TO_LOW, label: 'Price: High to Low' },
  { value: AssetSort.PRICE_LOW_TO_HIGH, label: 'Price: Low to High' },
];

export const AssetTypesFilters = [
  { value: '', label: 'All' },
  // { value: AssestTypes.PRODUCT, label: 'PRODUCT' },
  { value: AssestTypes.EXPERIENCE, label: 'Experiences' },
  { value: AssestTypes.TRAINING, label: 'Trainings' },
];

export const AssetTypesFiltersWithoutAll = [
  // { value: AssestTypes.PRODUCT, label: 'PRODUCT' },
  { value: AssestTypes.EXPERIENCE, label: 'Experiences' },
  { value: AssestTypes.TRAINING, label: 'Trainings' },
];

export const TIME_FORMAT = 'HH:mm';
export const TIME_WITH_SEC = 'HH:mm:ss+HH';
export const TIME_WITH_SEC_FORMAT = 'HH:mm:ssZ';

export const toastStatus = {
  success: 'success',
  error: 'error',
  warning: 'warning',
};

export const MIN_LENGTH_SERACHABLE_SELECT_FOR_SEARCH = 3;

export const PAGING_DOTS = '...';

export const authType = {
  password: 'PASSWORD',
  google: 'GOOGLE',
  facebook: 'FACEBOOK',
  oneTimePassword: 'ONE_TIME_PASSWORD',
};

export const PRODUCT_DETAILS_OPTIONS: OptionsProps[] = [
  { label: 'AVAILABLE', value: 'AVAILABLE' },
  { label: 'NOT AVAILABLE', value: 'NOT_AVAILABLE' },
];

export enum ModalName {
  Register = 'Register',
  ResetPassword = 'ResetPassword',
  SignIn = 'SignIn',
  Message = 'Message',
  HeaderMenue = 'HeaderMenue',
  ForgotPassword = 'ForgotPassword',
}

export const ratingsNumbers: number[] = [1, 2, 3, 4, 5];
export const STEPPER_DATA_ADMIN = {
  steps: ['STEP1', 'STEP2'],
  descriptionOfEachStep: {
    STEP1: {
      name: 'Step 1',
      description: ``,
    },
    STEP2: {
      name: 'Step 2',
      description: ``,
    },
  },
  labels: ['Company Details', 'Contact Person Details'],
};
export const STEPPER_DATA_ADMIN_WITH_KYB = {
  steps: ['STEP1', 'STEP2', 'STEP3'],
  descriptionOfEachStep: {
    STEP1: {
      name: 'Step 1',
      description: ``,
    },
    STEP2: {
      name: 'Step 2',
      description: ``,
    },
    STEP3: {
      name: 'Step 3',
      description: ``,
    },
  },
  labels: ['Company Details', 'Contact Person Details', 'KYB Details'],
};
export const STEPPER_DATA_PROFILE_VENDOR = {
  steps: ['STEP1', 'STEP2', 'STEP3'],
  descriptionOfEachStep: {
    STEP1: {
      name: 'Step 1',
      description: ``,
    },
    STEP2: {
      name: 'Step 2',
      description: ``,
    },
    STEP3: {
      name: 'Step 3',
      description: ``,
    },
  },
  labels: ['Company Details', 'Contact Person Details', 'KYB Details'],
};
export const USER_MODAL_CONTENT = {
  SUCCESS: {
    title: 'Hooray! 🥳🎉🎊',
    subText: 'Your Booking is Successful',
    extraaText: ' and your Booking number is',
  },
  FAILURE: {
    title: 'Booking Failed!',
    subText: 'Your Booking is Failed because of an payment :reason',
    extraaText: ' and your payment reference no is',
  },
  PAYMENT_INITIATED: {
    title: 'Payment Already Initiated!',
    subText: 'Your payment is already initiated in another tab.',
    extraaText: '',
  },
};
export const STEPPER_DATA_VENDOR = {
  steps: ['STEP1', 'STEP2', 'STEP3', 'STEP4', 'STEP5'],
  descriptionOfEachStep: {
    STEP1: {
      name: 'Basic Information',
      description: ``,
    },
    STEP2: {
      name: 'Additional Sections',
      description: ``,
    },
    STEP3: {
      name: 'Attachments',
      description: ``,
    },
    STEP4: {
      name: 'Locations',
      description: ``,
    },
    STEP5: {
      name: 'Refund Policy',
      description: ``,
    },
  },
  labels: [
    'Basic Information',
    'Additional Sections',
    'Attachments',
    'Locations',
    'Refund Policy',
  ],
};

export const ASSET_CREATEION_STEPPER = {
  title: {
    [AssestTypes.EXPERIENCE]: 'Craft Your Experience',
    [AssestTypes.TRAINING]: 'Craft Your Training Session',
    [AssestTypes.PRODUCT]: 'Craft Your Product',
  },
  steps: ['STEP1', 'STEP2', 'STEP3', 'STEP4', 'STEP5'],
  descriptionOfEachStep: {
    [AssestTypes.EXPERIENCE]: {
      STEP1: {
        name: 'Basic Information',
        description: `Ignite the spirit of adventure and discovery as you design your unique experiences on our platform. With streamlined details and captivating descriptions, entice potential participants to join you on unforgettable journeys of exploration and joy.`,
      },
      STEP2: {
        name: 'Additional Sections',
        description: `Create at least one section to include in your listing. You can add multiple sections such as Terms & Conditions, Itinerary, Package Inclusions/Exclusions, Prerequisites, and more.`,
      },
      STEP3: {
        name: 'Attachments',
        description: `Upload Supporting Documents: Attach any relevant files and documents to provide users with comprehensive details.`,
      },
      STEP4: {
        name: 'Locations',
        description: `Add specific geographic points relevant to your offering, such as assembly points, meeting spots, or key landmarks.`,
      },
      STEP5: {
        name: 'Refund Policy',
        description: `Define your refund policy preferences by specifying up to 3 refund rules, each allowing customization of cancellation periods and refund percentages. Optionally, you can select the "No Refunds" checkbox. Please note that auto-refunds will be issued based on these configured refund rules.`,
      },
    },
    [AssestTypes.TRAINING]: {
      STEP1: {
        name: 'Basic Information',
        description: `Embark on a journey of knowledge-sharing and empowerment as you create your training sessions. With simplified and essential details, captivate potential users on our platform and inspire them to embark on their learning adventure.
        `,
      },
      STEP2: {
        name: 'Additional Sections',
        description: `Create at least one section to include in your listing. You can add multiple sections such as Terms & Conditions, Itinerary, Package Inclusions/Exclusions, Prerequisites, and more.`,
      },
      STEP3: {
        name: 'Attachments',
        description: `Upload Supporting Documents: Attach any relevant files and documents to provide users with comprehensive details.`,
      },
      STEP4: {
        name: 'Locations',
        description: `Add specific geographic points relevant to your offering, such as assembly points, meeting spots, or key landmarks.`,
      },
      STEP5: {
        name: 'Refund Policy',
        description: `Define your refund policy preferences by specifying up to 3 refund rules, each allowing customization of cancellation periods and refund percentages. Optionally, you can select the "No Refunds" checkbox. Please note that auto-refunds will be issued based on these configured refund rules.`,
      },
    },
    [AssestTypes.PRODUCT]: {
      STEP1: {
        name: 'Basic Information',
        description: `Add your product details here. Add a title, description, and price for your product.`,
      },
      STEP2: {
        name: 'Additional Sections',
        description: `Additional asset-related insights, complementing the comprehensive understanding of the subject matter.`,
      },
      STEP3: {
        name: 'Attachments',
        description: `Upload Supporting Documents: Attach any relevant files and documents to provide users with comprehensive details.`,
      },
      STEP4: {
        name: 'Locations',
        description: `Add specific geographic points relevant to your offering, such as assembly points, meeting spots, or key landmarks.`,
      },
      STEP5: {
        name: 'Refund Policy',
        description: `Define your refund policy preferences by specifying up to 3 refund rules, each allowing customization of cancellation periods and refund percentages. Optionally, you can select the "No Refunds" checkbox. Please note that auto-refunds will be issued based on these configured refund rules.`,
      },
    },
  },
  labels: [
    'Basic Information',
    'Additional Sections',
    'Attachments',
    'Locations',
    'Refund Policy',
  ],
};

export const VENDOR_SIDE_BAR_DATA = [
  {
    href: VENDOR_ENDPOINTS.DASHBOARD,
    title: 'Dashboard',
    img: DASHBOARD,
  },
  {
    href: VENDOR_ENDPOINTS.ASSET_MANAGMENT.HOME,
    title: 'Asset Management',
    img: WORK,
  },
  {
    href: VENDOR_ENDPOINTS.BOOKINGS,
    title: 'Bookings',
    img: ASSIGNMENT,
  },
  {
    href: VENDOR_ENDPOINTS.INVENTORY,
    title: 'Inventory',
    img: DASHBOARD,
  },
  {
    href: VENDOR_ENDPOINTS.BANKING_DETAILS,
    title: 'Banking Details',
    img: MONEY,
  },
  {
    href: VENDOR_ENDPOINTS.TRANSACTIONS.HOME,
    title: 'Balances & Transactions',
    img: MONEY,
  },
  {
    href: VENDOR_ENDPOINTS.REFERRALS,
    title: 'Referral Requests',
    img: NETWORK,
  },
  {
    href: VENDOR_ENDPOINTS.REFUND_REQUESTS,
    title: 'Refunds & Disputes',
    img: REFUND,
  },
  {
    href: VENDOR_ENDPOINTS.MENTORS.HOME,
    title: 'Mentors',
    img: MENTORMANAGE,
  },
];
export const ADMIN_SIDE_BAR_DATA = [
  {
    href: ADMIN_ENDPOINTS.DASHBOARD,
    title: 'Dashboard',
    img: DASHBOARD,
  },
  {
    href: '',
    title: 'Master Data',
    img: MASTERDATA,
    DROPDOWN_DATA: [
      {
        href: ADMIN_ENDPOINTS.CATEGORIES,
        title: 'Category Management',
        img: CATMANGEMENT,
      },
      {
        href: ADMIN_ENDPOINTS.FAQS_MANAGEMENT.HOME,
        title: 'Faq Management',
        img: FAQMANAGEMENT,
      },
      // this will be used in future
      // {
      //   href: ADMIN_ENDPOINTS.SERVICE_LOCATION,
      //   title: 'Service Location',
      //   img: LOCATION,
      // },
      {
        href: ADMIN_ENDPOINTS.ATTRIBUTES_MANAGEMENT.HOME,
        title: 'Rating Attributes',
        img: RATINGMANGE,
      },
      {
        href: ADMIN_ENDPOINTS.HERO_SECTION.HOME,
        title: 'Hero Section',
        img: SECTION,
      },
    ],
  },
  {
    href: ADMIN_ENDPOINTS.ASSET_MANAGMENT.HOME,
    title: 'Asset Management',
    img: WORK,
  },
  {
    href: ADMIN_ENDPOINTS.BOOKINGS,
    title: 'Bookings',
    img: ASSIGNMENT,
  },
  {
    href: ADMIN_ENDPOINTS.TRANSACTIONS.HOME,
    title: 'Balances & Transactions',
    img: MONEY,
  },
  {
    href: ADMIN_ENDPOINTS.REFUND_REQUESTS,
    title: 'Refunds & Disputes',
    img: REFUND,
  },
  {
    href: ADMIN_ENDPOINTS.USERS_MANAGEMENT.HOME,
    title: 'Users Management',
    img: USERMANGE,
  },
  {
    href: ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.HOME,
    title: 'Vendor Management',
    img: VENDORMANAGE,
  },
  {
    href: ADMIN_ENDPOINTS.CONCIERGE,
    title: 'Concierge Management',
    img: CONCIERGEMANAGE,
  },
];
export const VENDOR_MODAL_CONTENT = {
  SUBMIT_REQUEST: {
    title: 'Profile Submission',
    content:
      'After Submission you cannot edit this data so please check before submitting.',
  },
  DELETE_CONTACT: {
    title: 'Delete Contact',
    content: 'Are you sure you want to delete this contact?',
  },
  DELETE_ADDRESS: {
    title: 'Delete Address',
    content: 'Are you sure you want to delete this Address?',
  },
  CERTIFICATE_MODAL: {
    PREVIEW: 'Preview Certificate',
    IMAGE_UPLOAD: 'Upload Affiliate Logo',
  },
  REFERRALL_HISTORY: {
    title: 'Referral History',
  },
};

export const categoryTitle = 'Categories';
export const categorySubtitle = `Step into a world of endless adventures and learning opportunities! Whether you're looking for something thrilling, relaxing, or educational, we've got activities to match every interest. Dive in, find your next great experience, and meet amazing new friends along the way!`;
export const topCategoryTitle = 'Explore Featured <span>Categories</span>';
export const name_Ascending = 'NAME_ASCENDING';
export const name_Descending = 'NAME_DESCENDING';

export const SUPPORT_MENU = [
  {
    path: APPLICATION_ENDPOINTS.FAQS,
    label: "FAQ's",
  },
  {
    path: APPLICATION_ENDPOINTS.CONTACT_US,
    label: 'Contact Us',
  },
  {
    path: APPLICATION_ENDPOINTS.TERMS_CONDITION,
    label: 'Terms & Conditions',
  },
  {
    path: APPLICATION_ENDPOINTS.PRIVACY_POLICY,
    label: 'Privacy Policy',
  },
  {
    path: APPLICATION_ENDPOINTS.REFUND_POLICY,
    label: 'Cancellation & Refund Policy',
  },
];

export const USER_FOOTER_LINKS = [
  {
    key: 'Company',
    values: [
      {
        path: APPLICATION_ENDPOINTS.PARTNER,
        label: 'Partner with us',
      },
      {
        path: APPLICATION_ENDPOINTS.CONTACT_US,
        label: 'Contact Us',
      },
      {
        path: APPLICATION_ENDPOINTS.ABOUT_US,
        label: 'About us',
      },
      {
        path: APPLICATION_ENDPOINTS.FAQS,
        label: 'Help and Support',
      },
    ],
  },
  {
    key: 'Terms',
    values: [
      {
        path: APPLICATION_ENDPOINTS.TERMS_CONDITION,
        label: 'Terms & Conditions',
      },
      {
        path: APPLICATION_ENDPOINTS.PRIVACY_POLICY,
        label: 'Privacy Policy',
      },
      {
        path: APPLICATION_ENDPOINTS.REFUND_POLICY,
        label: 'Cancellation & Refund Policy',
      },
    ],
  },
];
export const RazorPayMessages = {
  CANCEL: {
    reason: 'Cancelled',
    code: 'Payment cancelled',
    description: 'Your Payment is cancelled',
  },
  TIMEOUT: {
    reason: 'Timeout',
    code: 'Payment Timeout',
    description:
      'Your payment was canceled due to a timeout. If any money was deducted from your account, please check your bookings.',
  },
  COMPANY_NAME: 'Magucho',
  TIME: 300,
};

export const PaymentPageTimerConfiguration = {
  TIME: RazorPayMessages.TIME,
  UNIT: 'seconds',
};
export const PROFILE_MENU = [
  {
    value: 'personal',
    label: 'Personal Details',
  },
  {
    value: 'security',
    label: 'Security Details',
  },
  {
    value: 'shipping',
    label: 'Shipping Address',
  },
  {
    value: 'kyc',
    label: 'KYC',
  },
  {
    value: 'address',
    label: 'Address',
  },
];
export const MaritalStatusOptions = [
  { value: '', label: 'Select Marital Status' },
  { value: 'PREFER_NOT_TO_SAY', label: 'Prefer Not To Say' },
  { value: 'SEPARATED', label: 'Separated' },
  { value: 'SINGLE', label: 'Single' },
  { value: 'MARRIED', label: 'Married' },
  { value: 'DIVORCED', label: 'Divorced' },
  { value: 'WIDOWED', label: 'Widowed' },
];
export const COUNTRY_CODE = [
  {
    value: '+91',
    label: '+91',
  },
];

export const mappedInfoDescription = {
  BOOKING_DETAILS: {
    COMMENT:
      'Let the vendor know any special requests or preferences from your side (Eg: Wishes, if its a gift). Your feedback helps us tailor your experience!',
    PHONE: 'Primary participant phone number for vendor communication.',
    EMAIL: 'Primary participant email  to recive information.',
    FIRST_NAME: 'First Name of Primary participant.',
    LAST_NAME: 'Last Name of Primary participant.',
  },
  COMPANY_INFO_MESSAGES: {
    BUSINESS_NAME:
      'Identifying name of your enterprise for recognition and branding',
    INDIVIDUAL_NAME:
      'In the case of an individual, please enter your full name as it appears on your PAN card',
    BUSINESS_EMAIL:
      'Official email address for communication and correspondence for your Business',
    BUSINESS_CONTACT_NUMBER:
      'Official contact for authentication and communication',
    BOOKING_CONTACT_NUMBER:
      'Booking contact for asset delivery or further information will be shared on this number',
    BUSINESS_WEBSITE:
      'Online presence or product associated with your business',
    BUSINESS_DISPLAY_NAME:
      'Visible name associated with the business or product',
    BUSINESS_INDUSTRY: 'Field or sector in which your business operates',
    BUSINESS_DESCRIPTION:
      'Please provide a brief description of your business. This information will be displayed to users.',
  },
  VENDOR_INFO_MESSAGES: {
    VENDOR_EMAIL: 'Primary email address for the company administrator',
    VENDOR_FIRSTNAME: 'First name of the company administrator',
    VENDOR_LASTNAME: 'Last name of the company administrator',
    VENDOR_CONTACT_NUMBER:
      'Direct contact number for the company administrator',
  },
  ASSET_CREATION_INFO: {
    HOME: {
      NAME: 'Distinctive name for the asset being created.',
      SHORT_DESCRIPTION: 'Brief overview or summary of the asset.',
      IMAGES_GROUP_NAME:
        'Identifier for a group of images associated with the asset.',
      DESCRIPTION: 'Detailed information or narrative about the asset',
      CATEGORY: 'Class or type under which the asset is categorized',
      TAGS: 'Keywords or labels associated with the asset (Add upto 5 Tags)',
      LOCATION_NAME: 'Name identifying the specific location of the asset',
      LOCATION_ADDRESS:
        "Physical address or coordinates of the asset's location",
      BOOKING_PRICE: 'Displays the regular price for users to book.',
      ACTUAL_PRICE:
        'The current value of the asset, considering any adjustments.',
      BASE_PRICE: 'The initial value of the asset before any adjustments.',
      MAX_DAYS: 'The maximum duration allowed for the asset on rent.',
      TURN_AROUND_TIME: 'The time taken to complete the process.',
      MIN_DAYS: 'The minimum duration allowed for the asset on rent',
      START_DATE: 'The date when the asset renting is expected to be started',
      END_DATE: 'The date when the asset renting is expected to be completed',
      LOCATION: 'The Locations where the asset is available',
      LOCATION_ADDRESS_STEP: 'Address of the Location',
      PRIMARY_LOCATION_NAME:
        'The Primary Location where the asset is available',
      PRIMARY_LOCATION_ADDRESS:
        'The address of primary Location where the asset is available',
      QUANTITY: 'Indicates the total number of units available for booking.',
      TAX_SLAB: 'Choose the applicable tax rate for this service',
    },
    ADDITIONAL_INFO: {
      TITLE: 'Title for the section',
      DESCRIPTION: 'Description for the section',
    },
    ATTACH_DOCUMENTS: {
      DOCUMENT_TITLE: 'Enter a descriptive name for the document',
      DOCUMENT_UPLOAD_TITLE: 'Click to select a document from your device.',
    },
    LOCATIONS: {
      LOCATION_NAME:
        'Name identifying a specific location associated with the asset.',
      ADD_LOCATION:
        'Option to include additional locations relevant to the asset.',
    },
  },
  PRE_DEFINED_PRICE_INFO: {
    BASE_PRICE:
      'The initial or starting price of the asset when it was first listed or offered for sale.',
    MIN_PRICE: 'The lowest recorded price for the asset.',
    MAX_PRICE: 'The highest recorded price for the asset.',
    TAX: 'The applicable tax rate for this service',
    PLATFORM_COMMISSION:
      'The commission received by the administrator for facilitating the asset transaction.',
  },
  BOOKINGS: {
    COMMENT:
      'Let us know any special requests or preferences from your side. Your feedback helps us tailor your experience!',
  },
};
export const CURRENCY = {
  INR: 'INR',
};

// vendor modal content

export const PRODUCT_ACTIONS = {
  DRAFT: {
    title: 'Draft Product',
    content: 'Are you sure you want to draft this product?',
  },
  REVIEW_REQUEST: {
    title: 'Request for Review Product',
    content: 'Are you sure you want to Request for Review this product?',
  },
  PUBLISH: {
    title: 'Publish Product',
    content: 'Are you sure you want to publish this product?',
  },
  UNLIST: {
    title: 'Unlist Product',
    content: 'Are you sure you want to unlist this product?',
  },
  DELETE: {
    title: 'Delete Product',
    content: 'Are you sure you want to delete this product?',
  },
  APPROVED: {
    title: 'Approve Product',
    content: 'Are you sure you want to approve product!',
  },
  REQUEST_CHANGE: {
    title: 'Request for Change',
    content: 'Are you sure you want to Request for Change this product?',
  },
  WITHDRAW: {
    title: 'Request to Withdraw',
    content: 'Are you sure you want to Withdraw the review request?',
  },
};

export const BANK_ACTIONS = {
  DELETE: {
    title: 'Delete Bank',
    content: 'Are you sure you want to delete this bank account?',
  },
};
export const HERO_SECTION_ACTIONS = {
  DELETE: {
    title: 'Delete Hero Section',
    content: 'Are you sure you want to delete hero section?',
  },
};
export const EXPERIENCE_ACTIONS = {
  EXPERIENCE_UPDATE_TITLE: 'Update Experience Status',

  DRAFT: {
    content: 'Status: Draft',
  },
  REVIEW_REQUEST: {
    content: 'Status: Review Request',
  },
  PUBLISH: {
    content: 'Status: Publish',
  },
  UNLIST: {
    content: 'Status: Unlist',
  },
  DELETE: {
    title: 'Delete Experience',
    content: 'Are you sure you want to delete this experience?',
  },
  APPROVED: {
    content: 'Status: Approve',
  },
  REQUEST_CHANGE: {
    content: 'Status: Request for Change',
  },
  WITHDRAW: {
    content: 'Status: Draft',
  },
  VIEW_REMARKS: {
    title: 'View Remarks',
    content: 'Status: Review Requested',
  },
};

export const VERIFY_EMAIL_CONTENT = {
  TITLE: 'You have successfully signed up',
  DESCRIPTION:
    'Email has been sent. Please verify your email and then try logging in.',
};
export const PASSWORD_CONTENT_MESSAGES = {
  RESET_PASSWORD: {
    TITLE: 'Your password has been reset',
    DESCRIPTION: 'Please login again as your password changed!',
  },
  FORGORT_PASSWORD: {
    TITLE: 'We have sent a password recover instructions to your email',
    DESCRIPTION: 'Did not receive the email? check your spam folder.',
  },
};

export const TRAINING_ACTIONS = {
  TRAINING_UPDATE_TITLE: 'Update Training Status',
  DRAFT: {
    content: 'Status: Draft',
  },
  REVIEW_REQUEST: {
    content: 'Status: Review Request',
  },
  PUBLISH: {
    content: 'Status: Publish',
  },
  UNLIST: {
    content: 'Status: Unlist',
  },
  DELETE: {
    title: 'Delete Training',
    content: 'Are you sure you want to delete this training?',
  },
  APPROVED: {
    content: 'Status: Approve',
  },
  REQUEST_CHANGE: {
    content: 'Status: Request for Change',
  },
  WITHDRAW: {
    content: 'Status: Draft',
  },
  VIEW_REMARKS: {
    title: 'View Remarks',
    content: 'Status: Review Requested',
  },
};
export const FilterSearchUrls = {
  [FilterTypes.TAGS]: '/home/search-tags',
  [FilterTypes.VENDOR]: '/home/search-companies',
};
export const FilterLableUrls = {
  VENDOR: '/home/companies',
  TAGS: 'home/tags',
};
export const FILTER_MESSAGES = {
  NOT_FOUND: 'No Filters Applied',
  DEFAULT_MEESAGE: 'Search By Tag',
  COMPANY_PLACEHOLDER: 'Search By Company Name',
  TAG_PLACEHOLDER: 'Search By Tag Name',
};

export const MIN_AGE_SIGNUP = 10;
// Admin Content

export const ADMIN_MODAL_CONTENT = {
  DENY_REQUEST: {
    title: 'Deny Request',
    content: 'Are you sure you want to deny this request?',
  },
  APPROVE_REQUEST: {
    title: 'Approve Request',
    content: 'Are you sure you want to approve request?',
  },
  SEND_INVITE: {
    title: 'Send Invite',
    content: 'Are you sure you want to send an invite for this request?',
  },
  RESEND_INVITE: {
    title: 'Resend Invite',
    content: 'Are you sure you want to resend an invite for this request?',
  },
  ACTIVE: {
    title: 'Active Vendor',
    content: 'Are you sure you want to Active the Vendor?',
  },
  DISABLE: {
    title: 'Disable Vendor',
    content: 'Are you sure you want to disable the vendor?',
    content_booking:
      'This vendor has :bookingCount active bookings confirm to disable.',
  },
  CONCIERGE: {
    UPDATE: {
      title: 'Concierge Request Details',
      content: '',
    },
    title: 'Concierge Request',
    content:
      'Are you sure you want to update the status of this concierge request?',
  },
  USERS: {
    ENABLE: {
      title: 'Enable User',
      content: 'Are you sure you want to activate the user?',
    },
    DISABLE: {
      title: 'Disable User',
      content: 'Are you sure you want to deactivate the user?',
    },
  },
};
export const PHONE_NUMBER_UPDATE_CONTENT = {
  EDIT: {
    title: 'Phone Number Updation',
    content:
      'Are you sure you want to update the phone number because you will lose your Phone Verification?',
  },
};

export const CATEGORY_ACTION_CONTENT = {
  EDIT: {
    title: 'Save Changes',
    content: 'Are you sure you want to save changes?',
  },
  DELETE: {
    title: 'Delete',
    content: 'Are you sure you want to delete?',
  },
  ENABLE: {
    title: 'Enable/Disable Category',
    content: 'Are you sure you want to change the status of this category?',
  },
};
export const EmptyImage = '/random-image';
export const KYC_ACTION_CONTENT = {
  EDIT: {
    title: 'Reset Count',
    content: 'Are you sure you want to reset the count?',
  },
};
export const FAQ_ACTION_CONTENT = {
  EDIT: {
    title: 'Save Changes',
    content: 'Are you sure you want to save changes?',
  },
  DELETE: {
    title: 'Delete',
    content: 'Are you sure you want to delete?',
  },
};

export const SCHEDULE_COLUMNS = [
  'Selected Dates',
  'Select Availability',
  'Base Price',
  'Dynamic Pricing (if any)',
  'Total Price',
];

export const MODAL_LINK_CONTENT = {
  CHECK_PLATFORM_COMMISSION: {
    title: 'Click the link below to check/update Platform Commission',
  },
};

export const publishedCheckListForVendor = [
  'Agreed to platform commission set by platform under pricing option tab in detail page!',
];
export const publishedCheckListForVendorOptions = [
  {
    label:
      'Agreed to platform commission set by platform under pricing option tab in detail page!',
    value: 'platformCommission',
  },
];

export const publishedCheckListForAdmin = [
  'Platform restrictions & commision are set!',
];
export const AdminAssetActionsData = {
  APPROVED: {
    title: 'Approve',
    content: 'Are you sure you want to Approve?',
  },
  REQUEST_FOR_REVIEW: {
    title: 'Request For Change',
    content: 'Are you sure you want to send Request for change?',
  },
};
export const priceFilterList = [
  {
    label: 'Less than 1k',
    value: 'between-0-1k',
  },
  {
    label: '1k - 10k',
    value: 'between-1k-10k',
  },
  {
    label: '10k to 50k',
    value: 'between-10k-50k',
  },
  {
    label: '50k to 1L',
    value: 'between-50k-1l',
  },
  {
    label: 'More than 1L',
    value: 'more-than-1l',
  },
];
export const handleGetPrice = (id: string) => {
  switch (id) {
    case 'between-0-1k': {
      return {
        min: NUMBER.ZERO,
        max: NUMBER.ONE_THOUSAND,
      };
    }
    case 'between-1k-10k': {
      return {
        min: NUMBER.ONE_THOUSAND,
        max: NUMBER.TEN_THOUSAND,
      };
    }
    case 'between-10k-50k': {
      return {
        min: NUMBER.TEN_THOUSAND,
        max: NUMBER.FIFTY_THOUSAND,
      };
    }
    case 'between-50k-1l': {
      return {
        min: NUMBER.FIFTY_THOUSAND,
        max: NUMBER.ONE_LAKH,
      };
    }
    case 'more-than-1l': {
      return {
        min: NUMBER.ONE_LAKH,
        max: NUMBER.ONE_MILLION,
      };
    }
  }
};

export const defaultError: ErrorMessageType = {
  unmatched: [],
  isValidated: true,
  validates: [],
  matched: {},
};

export const BookAssetModalMsg = {
  LocationSubText: {
    Not_Matched: 'This product is not in your location',
    Not_Found: 'First select location.',
  },
  LocationTitle: {
    Not_Matched: 'Not In Location',
    Not_Found: 'Location.',
  },
  Referral: {
    subText: 'Request has been sent to the vendor',
    title: 'Referral request',
  },
};
export const EDITABLE_FEILDS = {
  company: [
    'description',
    'displayName',
    'website',
    'contactNumber',
    'logo',
    'signature',
  ],
  vendor: ['firstName', 'lastName', 'contactNumber','email'],
  proprietorship: [],
};
export const bookingStatusColors = {
  PENDING: {
    color: '#FFFFFF',
    backgroundColor: '#4682B4', // Steel Blue
    label: 'Pending',
  },
  CONFIRMED: {
    color: '#FFFFFF',
    backgroundColor: '#008000', // Green
    label: 'Confirmed',
  },
  CANCELLED: {
    color: '#FFFFFF',
    backgroundColor: '#FF6347', // Tomato Red
    label: 'Cancelled',
  },
  STARTED: {
    color: '#FFFFFF',
    backgroundColor: '#FFA500', // Dark Orange
    label: 'Started',
  },
  COMPLETED: {
    color: '#FFFFFF',
    backgroundColor: '#32CD32', // Lime Green
    label: 'Completed',
  },
  NO_SHOW: {
    color: '#FFFFFF',
    backgroundColor: '#808080', // Gray
    label: 'No Show',
  },
  REFUND_REQUESTED: {
    color: '#FFFFFF',
    backgroundColor: '#9932CC', // Dark Orchid
    label: 'Refund Requested',
  },
  REFUNDED: {
    color: '#FFFFFF',
    backgroundColor: '#90EE90', // Light Green
    label: 'Refunded',
  },
  FAILED: {
    color: '#FFFFFF',
    backgroundColor: '#8B0000', // Dark Red
    label: 'Failed',
  },
  DISPUTED: {
    color: '#000000', // Black text
    backgroundColor: '#FFFF00', // Yellow
    label: 'Disputed',
  },
  APPROVED: {
    color: '#FFFFFF', // Black text
    backgroundColor: '#008000', // Yellow
    label: 'Approved',
  },
  REVIEW_REQUESTED: {
    label: 'Review Requested',
    color: '#FFFFFF',
    backgroundColor: '#32CD32',
  },
};
export const ButtonTexts = {
  DELETE: 'Delete',
  DELETING: 'Deleting',
  UPDATE: 'Update',
  UPDATING: 'Updating',
  ADDING: 'ADDING',
  ADD: 'ADD',
  SAVE: 'Save',
  SEND: 'Send',
  SENDING: 'Sending',
  CANCEL: 'Cancel',
  RESET_PASSWORD: 'Re-set Password',
  SAVING: 'Saving',
  CREATE: 'Create',
  CREATING: 'Creating',
  YES: 'Yes',
  NO: 'No',
  CREATE_PAYOUT: 'Create Payout',
  VERIFYING: 'Verifying',
  CANCELLING: 'Cancelling',
  VERIFY: 'Verify',
  CONFIRM: 'Confirm',
  CLOSE: 'Close',
  ENABLE: 'Enable',
  DISABLE: 'Disable',
};
export const statusColors = {
  approved: {
    color: '#FFFFFF', // White text
    backgroundColor: '#008000', // Green background
  },
  rejected: {
    color: '#FFFFFF', // White text
    backgroundColor: '#FF6347', // Tomato Red background
  },
  submitted: {
    color: '#FFFFFF', // White text
    backgroundColor: '#32CD32', // Lime Green background
  },
  closed: {
    color: '#FFFFFF', // White text
    backgroundColor: '#7D7C7C', // Lime Green background
  },
  invited: {
    color: '#FFFFFF', // White text
    backgroundColor: '#4682B4', // Steel Blue background
  },
  disputed: {
    color: '#fff',
    backgroundColor: '#E72929',
  },
  inviteReady: {
    color: '#FFFFFF', // White text
    backgroundColor: '#6495ED', // Cornflower Blue background
  },
  inProcess: {
    color: '#FFFFFF', // White text
    backgroundColor: '#FFA500', // Dark Orange background
  },
  newRequest: {
    color: '#FFFFFF', // Black text
    backgroundColor: '#000000', // Light Gray background
  },
  active: {
    color: '#ffffff',
    backgroundColor: '#006826',
  },
  inActive: {
    color: '#FFFFFF',
    backgroundColor: '#C30000',
  },
  DRAFT: {
    color: '#FFFFFF',
    backgroundColor: '#000000',
  },
  PUBLISHED: {
    color: '#FFFFFF',
    backgroundColor: '#2c489e',
  },
  UNLISTED: {
    color: '#FFFFFF',
    backgroundColor: '#C30000',
  },
  REVIEW_REQUESTED: {
    color: '#FFFFFF',
    backgroundColor: '#32CD32',
  },
  PENDING: {
    color: '#FFFFFF',
    backgroundColor: '#4682B4',
  },
  INVITE_ACCEPTED: {
    color: '#FFFFFF',
    backgroundColor: '#00CED1',
  },
  AVAILABLE: {
    color: '#FFFFFF',
    backgroundColor: '#00CED1',
  },
  UNAVAILABLE: {
    color: '#FFFFFF',
    backgroundColor: '#FF6347',
  },
};
export const AssetStatusLabels: {
  [key in StatusManagementAction]: TableActionDescriptor;
} = {
  [StatusManagementAction.DRAFT]: {
    label: 'Draft',
    color: statusColors.DRAFT.color,
    backgroundColor: statusColors.DRAFT.backgroundColor,
  },
  [StatusManagementAction.PUBLISHED]: {
    label: 'Published',
    color: statusColors.PUBLISHED.color,
    backgroundColor: statusColors.PUBLISHED.backgroundColor,
  },
  [StatusManagementAction.UNLISTED]: {
    label: 'Unlisted',
    color: statusColors.UNLISTED.color,
    backgroundColor: statusColors.UNLISTED.backgroundColor,
  },
  [StatusManagementAction.REVIEW_REQUESTED]: {
    label: 'Request For Change',
    color: statusColors.REVIEW_REQUESTED.color,
    backgroundColor: statusColors.REVIEW_REQUESTED.backgroundColor,
  },
  [StatusManagementAction.APPROVED]: {
    label: 'Approved',
    color: statusColors.approved.color,
    backgroundColor: statusColors.approved.backgroundColor,
  },
  [StatusManagementAction.PENDING]: {
    label: 'Pending For Review',
    color: statusColors.PENDING.color,
    backgroundColor: statusColors.PENDING.backgroundColor,
  },
  [StatusManagementAction.EXPIRED]: {
    label: 'Expired',
    color: statusColors.closed.color,
    backgroundColor: statusColors.closed.backgroundColor,
  },
};

export const AssetActionsLabels: {
  [key in AssetManagementAction]: TableActionDescriptor;
} = {
  [AssetManagementAction.DRAFT]: {
    label: 'Draft',
    color: 'black',
  },
  [AssetManagementAction.PENDING]: {
    label: 'Request For Review',
    color: 'black',
  },
  [AssetManagementAction.PUBLISHED]: {
    label: 'Publish',
    color: 'black',
  },
  [AssetManagementAction.WITHDRAW]: {
    label: 'Withdraw Request',
    color: 'black',
  },
  [AssetManagementAction.REVIEW_REQUESTED]: {
    label: 'Review Request',
    color: 'black',
  },
  [AssetManagementAction.UNLISTED]: {
    label: 'Unlist',
    color: 'black',
  },
  [AssetManagementAction.DELETE]: {
    label: 'Delete',
    color: 'black',
  },
  [AssetManagementAction.NONE]: {
    label: 'None',
    color: 'black',
  },
};

export const POLICY_CONFIGURATION_GUIDE = [
  {
    key: 1,
    text: 'Customize up to 3 cancellation rules, with each subsequent rule featuring a shorter cancellation window and a reduced refund percentage compared to the previous one.',
  },
  {
    key: 2,
    text: 'For instance: Rule 1 - Cancel at least 10 days prior for a 50% refund, Rule 2 - Cancel within 5 days for a 25% refund, Rule 3 - Cancel within 24 hours for a 10% refund.',
  },
];

export const getFileExtensionIcon = (fileName: string) => {
  const extension = fileName.split('.').pop()?.toLowerCase();
  switch (extension) {
    case 'pdf':
      return pdf;
    case 'docx':
      return docx;
    case 'doc':
      return doc;
    default:
      return unkown;
  }
};

export const HOMEPAGE_DEFAULT_HERO_SECTION = {
  title: 'Explore and Reserve an Unforgettable <span>Experience</span>',
  shortDescription:
    "Discover unique and diverse experiences tailored to your passions. From adventurous outdoor escapades and serene wellness retreats to immersive cultural tours and exclusive culinary delights, our Experiences tab offers something for everyone. Whether you're seeking a thrill or a tranquil escape, explore our handpicked selections to find the perfect experience. Dive into new adventures, learn something extraordinary, and create unforgettable memories with our expertly crafted offerings.",
  buttonText: 'Explore',
  buttonLink: APPLICATION_ENDPOINTS.EXPERIENCE_LISTING,
  isActive: true,
  leftImage: {
    basePath: 'admin/hero-section-images/',
    fileName: 'img-2-24-31---83436-1723622884212.jpg',
    alt: 'Top banner',
    publicUrl: TOPBANNER,
  },
  rightImage: {
    basePath: 'admin/hero-section-images/',
    fileName: 'img-2-24-31---82651-1723622892468.jpg',
    alt: 'Top background banner',
    publicUrl: BGTOPBANNER,
  },
  id: '1',
};
