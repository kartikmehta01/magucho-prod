import {
  AssetTabsType,
  FaqsTabsType,
  ReferralTabsType,
  UsersTabsType,
  VendorTabsType,
} from '../types';

import { AssestTypes } from '@/types';
import { RefundUrlsProps } from '@/features/vendor/types';

export const APIS_ENDPOINTS = {
  activeHeroSection: '/home/hero-sections/active',
  login: '/auth/login',
  refreshToken: '/auth/refresh',
  profile: '/users',
  userDetails: '/users/:id/details',
  profileAttributes: '/users/:id/reviews',
  signup: '/auth/sign-up',
  supportRequest: '/support/requests',
  vendorOnboard: '/vendor/requests',
  verifyAccount: '/auth/verify-account',
  resetPassword: '/auth/reset-password-link',
  NewPassword: '/auth/reset-password',
  currentUserProfile: '/users/me',
  updatePassword: '/users/update-password',
  setPassword: '/users/set-password',
  socialLogin: '/auth/social-login',
  restPassword: '/restPassword',
  editProfile: '/editProfile',
  changePassword: '/changePassword',
  productBySlug: '/listings/product/slug',
  experienceBySlug: '/listings/experience/slug',
  experienceListing: '/experiences',
  categories: '/admin/categories',
  bankAccount: {
    bankAccountListing: '/companies/{id}/bank-accounts',
    addBankAccount: '/companies/bank-accounts',
    verifyBankAccount: '/kyc/verifications/bank-account',
  },

  trainingListing: '/trainings',
  allCategories: '/home/categories',
  allCategoriesOptions: '/home/categories-list',
  assetSearch: '/home/search',
  categoriesBySlug: '/home/categories/slug',
  faq: '/faqs',
  serviceLocation: '/home/service-locations',
  bookings: '/bookings',
  bookingsHistory: '/bookings/:id/history',
  bookingsCancellationQuote: '/bookings/:id/cancellation-quote',
  bookingsCancellation: '/bookings/:id/cancel',
  bookingsCancellationUser: 'users/bookings/:id/cancel',
  bookingsCancellationUserBeforePayment: 'order/:id/cancel',
  awsPreSignedUrl: '/aws/getS3SignedUrl',
  bookingsMasterdata: '/bookings/status-data',
  bookingsChangeStatus: '/bookings/:id/change-status',
  All_Refunds: '/refund',
  Refund_Retry: '/refund/{id}/retry',
  bookingsRefundRequest: {
    CREATE: '/refund/booking/:id/requests',
    REFUND_REQUEST_BOOKING_BY_ID: '/refund/booking/:id/requests',
    ALL_REFUND_REQUESTS: '/refund/requests',
    REFUND_REQUEST_DETAILS: '/refund/booking/:bookingId/requests/:id',
    REFUND_REQUEST_ACTION: '/refund/requests/:id',
    REFUNDED_PERCENTAGE: 'refund/booking/:bookingId',
  },
  userBookings: '/users/bookings',
  bookingDateRange: 'home/date-range',
  dashboard: '/companies/dashboard',
  certificate: {
    HOME: '/certificates/:id',
    QUERY: '/certificates/type/:type/asset/:assetSlug',
    ADD_LOGOS: '/certificates/certificate-options',
    CREATE: '/certificates',
    GET_ALL_CERTIFICATES: '/certificates/booking/:id',
    DELETE_LOGOS:
      '/certificates/type/:type/certificate-options/:certificateOptionId',
    GET_LOGOS: '/certificates/certificate-options/type/:type/asset/:assetId',
    GET_CERTIFICATES: '/certificates/type/:type/asset/:assetId',
  },
  productApiEndpoints: {
    HOME: '/products',
    SCHEDULE: '/products/:id/schedule',
  },
  trainingApiEndpoints: {
    HOME: '/trainings',
    HOME_FIND: '/trainings/find',
  },
  kyc: {
    HOME: '/kyc',
    DOCUMENTS: 'kyc/validation-list',
    USER_DOCS: 'kyc/validation-list/user',
    USER_VERIFY: '/kyc/user',
    PHONE_VERIFY: '/kyc/verifications/phone',
    KYC_DATA: '/kyc/verifications/:id',
    KYC_DATA_USER: '/kyc/verifications/user/:id',
    RESET_COUNT: 'kyc/verification-reset-count/:id',
    RESET_COUNT_USER: 'kyc/user/verification-reset-count/:id',
  },
  experienceApiEndpoints: {
    HOME: '/experiences',
    HOME_FIND: '/experiences/find',
  },
  productExperienceApiEndpoints: {
    GET_COMPANY_PRODUCTS: '/product-experiences/company-products',
    UPDATE_PRODUCT_EXPERIENCE: '/product-experiences/:experienceId/pincodes',
    ADD_PRODUCT_TO_EXPERIENCE: '/product-experiences/:experienceId/add-product',
    REMOVE_PRODUCT_FROM_EXPERIENCE: '/product-experiences/:experienceId/remove-product',
    GET_EXPERIENCE_PRODUCT: '/product-experiences/:experienceId/product',
  },
  wishlistApiEndpoints: {
    MASTERDATA: '/revandrat/masterdata',
    ATTRIBUTES: '/review/attributes',
    CREATE: '/wishlist/create',
  },
  userAddresses: {
    HOME: 'users/:id/addresses',
    CREATE: 'users/addresses',
  },
  vendorApiEndpoints: {
    comment: {
      create: '/:assetType/reviews/:id/comments',
    },
    taxSlabs: '/home/tax-slabs',
    basePrice: {
      product: 'product/{id}/price',
      training: 'trainings/{id}/price',
      experience: 'experiences/{id}/price',
    },
    createTrainignStep1: '/trainings',
    createUpdateTrainignStep2: '/trainings/:assetId/sections',
    createUpdateTrainignStep3: '/trainings/:assetId/docs',
    createUpdateTrainignStep4: '/trainings/:assetId/locations-list',
    vendorCompanies: {
      HOME: '/companies',
      PROFILE: '/companies/:slug/profile',
    },
    companyAddresses: {
      HOME: 'companies/:id/addresses',
      CREATE: 'companies/addresses',
    },
    companyContacts: {
      HOME: '/companies/contacts/:id',
      ALL_CONTACTS: '/companies/:id/contacts',
      CREATE: '/companies/contacts',
    },
    userRatingsVendor: {
      HOME: '/users/attributes',
      CREATE: '/bookings/:bookingNumber/review-user',
      GET: '/bookings/{id}/user-review',
      GET_ALL_RATINGS: '/users/:id/ratings',
      GET_ALL_REVIEWS: '/users/:id/reviews',
    },
    businessIndustry: '/home/business-industries',
    createExperienceStep1: '/experiences',
    createUpdateExperienceStep2: '/experiences/:assetId/sections',
    createUpdateExperienceStep3: '/experiences/:assetId/docs',
    createUpdateExperienceStep4: '/experiences/:assetId/locations-list',
    createProductStep1: '/products',
    createUpdateProductStep2: '/products/:assetId/sections',
    createUpdateProductStep3: '/products/:assetId/docs',
    createUpdateProductStep4: '/products/:assetId/locations-list',
  },
  refundPolicy: {
    experience: '/experiences/:slug/refund-policy',
    training: '/trainings/:slug/refund-policy',
    product: '/products/:slug/refund-policy',
    refundUsingId: {
      CREATE: {
        experience: '/experiences/:id/refund-policy',
        training: '/trainings/:id/refund-policy',
        product: '/products/:id/refund-policy',
      },
      DELETE: {
        experience: '/experiences/refund-policy/:id',
        training: '/trainings/refund-policy/:id',
        product: '/products/refund-policy/:id',
      },
    },
    refundRemarksExperience: '/experiences/:id/refund-remarks',
    refundRemarksTraining: '/trainings/:id/refund-remarks',
    refundRemarksProduct: '/products/:id/refund-remarks',
  },
  adminApiEndpoints: {
    TRANSACTIONS: {
      PAYOUTS: {
        GET_TRANSACTION_READY_FOR_SETTLEMENT: '/payout/ready-for-settlement',
        GET_ALL_TRANSACTIONS: '/payout/sales',
        HOME: '/payout',
        DOWNLOAD_REPORT: '/invoice/reports',
      },
    },
    CONCIERGE: {
      HOME: '/support/concierge-requests',
    },
    HERO_SECTION: {
      HOME: '/admin/hero-sections',
    },
    REQUESTS: '/vendor/requests',
    VENDORS: {
      HOME: '/companies',
      STATUS: 'companies/:id/change-status',
    },

    USERS: {
      HOME: 'admin/users',
      UPDATE_STATUS: 'admin/users/:id/change-status',
    },
    COMMISSION: {
      training: '/trainings/:id/commission',
      product: '/products/:id/commission',
      experience: '/experiences/:id/commission',
    },
  },
  ratings: {
    EXPERIENCE: '/experiences/{id}/ratings',
    PRODUCT: '/products/{id}/ratings',
    TRAINING: '/trainings/{id}/ratings',
  },
  bookingReviews: {
    EXPERIENCE: '/bookings/{id}/review-experience',
    PRODUCT: '/products/{id}/reviews',
    TRAINING: '/bookings/{id}/review-training',
  },
  reviews: {
    EXPERIENCE: '/experiences/{id}/reviews',
    PRODUCT: '/products/{id}/reviews',
    TRAINING: '/trainings/{id}/reviews',
  },
  myReviews: {
    EXPERIENCE: '/users/experience-reviews/{id}',
    PRODUCT: '/users/product-reviews/{id}',
    TRAINING: '/users/training-reviews/{id}',
  },
  myBookingReviews: {
    EXPERIENCE: '/bookings/{id}/experience-review',
    PRODUCT: '/bookings/{id}/product-review',
    TRAINING: '/bookings/{id}/training-review',
  },
  attributes: {
    EXPERIENCE: '/experiences/attributes',
    PRODUCT: '/products/attributes',
    TRAINING: '/trainings/attributes',
    COMPANY: '/users/attributes',
  },

  RATING_ATTRIBUTES: {
    PRODUCT: {
      DELETE: '/admin/product-attributes/{id}',
      CREATE: '/admin/product-attributes',
    },
    TRAINING: {
      DELETE: '/admin/training-attributes/{id}',
      CREATE: '/admin/training-attributes',
    },
    EXPERIENCE: {
      DELETE: '/admin/experience-attributes/{id}',
      CREATE: '/admin/experience-attributes',
    },
    COMPANY: {
      DELETE: '/admin/user-attributes/{id}',
      CREATE: '/admin/user-attributes',
    },
  },

  REVIEW_DELETE: {
    PRODUCT: '/admin/product-reviews/{id}',
    TRAINING: '/admin/training-reviews/{id}',
    EXPERIENCE: '/admin/experience-reviews/{id}',
  },
  categoriesOfFaq: '/faqs/categories',
  waitlist: {
    HOME: '/waitlist/type/:type/slot/:slotId',
  },
  wishList: {
    HOME: 'users/wishlist',
    experiences: {
      HOME: '/experiences/:slug/wishlist',
    },
    products: {
      HOME: '/products/:slug/wishlist',
    },
    trainings: {
      HOME: '/trainings/:slug/wishlist',
    },
  },
  admin: {
    serviceLocations: '/admin/service-locations',
    VENDOR_REGISTRATION: {
      STEP1: {
        getDetails: '/vendor/requests',
        updateDetails: '/companies',
      },
      STEP2: {
        create: '/vendor',
        updateDetails: '/vendor',
      },
      STEP3: '',
      STEP4: '',
    },
  },
  priceOptions: {
    product: '/products/{id}/price-options',
    experience: '/experiences/{id}/price-options',
    training: '/trainings/{id}/price-options',
    withId: {
      product: '/products/price-options/{id}',
      experience: '/experiences/price-options/{id}',
      training: '/trainings/price-options/{id}',
    },
  },
  checkAvailability: '/order/check-availability',
  slot: {
    experience: '/experiences/{assetId}/slot-options',
    training: '/trainings/{assetId}/slot-options',
    withSlotId: {
      experience: '/experiences/slot-options/{slotId}',
      training: '/trainings/slot-options/{slotId}',
    },
  },
  assetSchedule: {
    product: '/products/{id}/schedule',
    experience: '/experiences/{id}/schedule',
    training: '/trainings/{id}/schedule',
    delete: {
      product: '/products/{id}/clear-schedule',
      experience: '/experiences/{id}/clear-schedule',
      training: '/trainings/{id}/clear-schedule',
    },
    day: {
      product: '/products/schedule/{id}',
      experience: '/experiences/schedule/{id}',
      training: '/trainings/schedule/{id}',
    },
    slot: {
      experience: '/experiences/{id}/schedule-type',
      training: '/trainings/{id}/schedule-type',
    },
    scheduledSlot: {
      product: '/products/scheduled-slots/{id}',
      experience: '/experiences/scheduled-slots/{id}',
      training: '/trainings/scheduled-slots/{id}',
    },
  },
  asset_checkout: '/order/checkout',
  referral: '/vendor/referral-requests',
  referralHistory: '/vendor/referral-requests/:id/history',
  referralStatus: '/vendor/referral-requests/{id}/change-status',
  assetReferral: {
    product: '/products/{slug}/sharing',
    experience: '/experiences/{slug}/sharing',
    training: '/trainings/{slug}/sharing',
  },
  raiseReferral: {
    product: '/products/{id}/referral-requests',
    experience: '/experiences/{id}/referral-requests',
    training: '/trainings/{id}/referral-requests',
  },
  aws: {
    getAssetUrl: '/aws/get-s3-signed-url',
  },
  vendorInventory: '/vendor-inventory',
  MENTOR: {
    GET_ALL: '/mentors',
    CREATE: '/mentors',
    UPDATE: '/mentors/:id',
    DELETE: '/mentors/:id',
  },
};

export const REFUND_URLS: RefundUrlsProps = {
  experience: APIS_ENDPOINTS.refundPolicy.experience,
  training: APIS_ENDPOINTS.refundPolicy.training,
  product: APIS_ENDPOINTS.refundPolicy.product,
};

export const COMMON_APPLICATION_ENDPOINTS = {
  LOGIN: '/auth/login',
  FORGOT_PASSWORD: '/auth/forgot-password',
  NEW_PASSWORD: '/reset-password',
  DASHBOARD: '/',
  TERMS_CONDITION: '/terms-conditions',
  ASSET_TERMS_CONDITIONS: '/asset-terms-conditions',
};

export const POSTAL_CODE_ENDPOINT = 'https://api.postalpincode.in/pincode';

export const APPLICATION_ENDPOINTS = {
  LOGIN: '/login',
  BOOKINGS: '/bookings',
  MY_PROFILE: '/profile',
  HOME: '/',
  PARTNER: '/partner-with-us',
  CERTIFICATE: '/certificate/mock',
  TERMS_CONDITION: '/help-and-support/terms-conditions',
  CONTACT_US: '/help-and-support/contact-us',
  PRIVACY_POLICY: '/help-and-support/privacy-policy',
  COOKIE_POLICY: '/help-and-support/cookie-policy',
  REFUND_POLICY: '/help-and-support/cancellation-refund-policy',
  SHIPPING_DELIVERY_POLICY: '/help-and-support/shipping-delivery-policy',
  ABOUT_US: '/about-us',
  FAQS: '/help-and-support/faqs',
  FEEDBACK_FORM: '/feedback',
  PRODUCT_LISTING: '/listing/product',
  EXPERIENCE_LISTING: '/listing/experience',
  TRAINING_LISTING: '/listing/training',
  PRODUCT_DETAILS: '/product/:slug',
  TRAINING_DETAILS: '/training/:slug',
  EXPERIENCE_DETAILS: '/experience/:slug',
  EXPLORE: '/explore',
  CATAGORY_DETAILS: '/explore/:slug',
  BOOKING_DETAILS: '/bookings/:slug',
  CONFIRM_PAY: '/confirm-pay',
  VENDOR_MOBILE_BOOKINGS: '/mobile-bookings',
  CONCIERGE: '/concierge',
  COMANY_DETAILS: '/company/:slug',
};

export const VENDOR_ENDPOINTS = {
  ...COMMON_APPLICATION_ENDPOINTS,
  SET_PASSWORD: '/users/set-password',
  TRANSACTIONS: {
    HOME: '/transactions',
    PAYOUT: '/transactions/payouts',
  },
  PROFILE_SUBMITTED_DETAILS: '/profile-submitted-details',
  ASSET_MANAGMENT: {
    HOME: '/asset-managment',
    EXPIRIENCES: `/asset-managment?activeTab=${AssestTypes.EXPERIENCE}`,
    TRAININGS: `/asset-managment?activeTab=${AssestTypes.TRAINING}`,
    PRODUCTS: `/asset-managment?activeTab=${AssestTypes.PRODUCT}`,
    ADDONSERVICES: '/asset-managment?activeTab=addOnServices',
    CREATE: {
      BASE: '/asset-managment/create',
      PRODUCT: '/asset-managment/create/product',
      TRAINING: '/asset-managment/create/training',
      EXPERIENCE: '/asset-managment/create/experience',
    },
    EDIT: {
      PRODUCT: '/asset-managment/create/product?step=STEP1',
      TRAINING: '/asset-managment/create/training?step=STEP1',
      EXPERIENCE: '/asset-managment/create/experience?step=STEP1',
    },
    PRODUCT: {
      HOME: '/asset-managment/product',
      info: `/asset-managment/product/:slug?activeTab=${AssetTabsType.info}`,
      schedule: `/asset-managment/product/:slug?activeTab=${AssetTabsType.schedule}`,
      price_options: `/asset-managment/product/:slug?activeTab=${AssetTabsType.pricing_option}`,
      booking: `/asset-managment/product/:slug?activeTab=${AssetTabsType.booking}`,
      review_rating: `/asset-managment/product/:slug?activeTab=${AssetTabsType.review_rating}`,
      referral_request: `/asset-managment/product/:slug?activeTab=${AssetTabsType.sharing}`,
    },
    EXPERIENCE: {
      HOME: '/asset-managment/experience',
      info: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.info}`,
      schedule: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.schedule}`,
      slot: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.slot}`,
      price_options: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.pricing_option}`,
      booking: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.booking}`,
      review_rating: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.review_rating}`,
      referral_request: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.sharing}`,
    },
    TRAINING: {
      HOME: '/asset-managment/training',
      info: `/asset-managment/training/:slug?activeTab=${AssetTabsType.info}`,
      schedule: `/asset-managment/training/:slug?activeTab=${AssetTabsType.schedule}`,
      slot: `/asset-managment/training/:slug?activeTab=${AssetTabsType.slot}`,
      price_options: `/asset-managment/training/:slug?activeTab=${AssetTabsType.pricing_option}`,
      booking: `/asset-managment/training/:slug?activeTab=${AssetTabsType.booking}`,
      review_rating: `/asset-managment/training/:slug?activeTab=${AssetTabsType.review_rating}`,
      referral_request: `/asset-managment/training/:slug?activeTab=${AssetTabsType.sharing}`,
      certificate: `/asset-managment/training/:slug?activeTab=${AssetTabsType.certificate}`,
    },
  },
  MENTORS: {
    HOME: '/mentors',
  },
  BOOKINGS: '/bookings',
  BANKING_DETAILS: '/banking-details',
  REFERRALS: '/referrals',
  REFERRALS_MANAGEMENT: {
    HOME: '/referrals',
    New_Requests: `/referrals?activeTab=${ReferralTabsType.New_Request}`,
    Approved_Requests: `/referrals?activeTab=${ReferralTabsType.Approved}`,
    Whitelisted_Requests: `/referrals?activeTab=${ReferralTabsType.Pre_Approved}`,
  },
  REFUND_REQUESTS: '/refund-requests',
  COLLABORATION_REQUEST: '/collaboration-requests',
  PROFILEINFO: '/profile-info',
};

export const ADMIN_ENDPOINTS = {
  ...COMMON_APPLICATION_ENDPOINTS,
  HERO_SECTION: {
    HOME: '/hero-section',
    CREATE: '/hero-section/create',
  },
  FAQS: '/faqs',
  BOOKINGS: '/bookings',
  REFUND_REQUESTS: '/refund-requests',
  CATEGORIES: '/categories',
  TRANSACTIONS: {
    HOME: '/transactions',
    PAYOUT: '/transactions/payouts',
  },
  SERVICE_LOCATION: '/service-locations',
  VENDOR_REGISTRATION: {
    HOME: '/vendor/registration',
    INPROCESS: '/vendor/registration?step=STEP1',
  },
  VENDOR_MANAGEMENT: {
    HOME: '/vendor-management',
    REQUESTS: `/vendor-management?activeTab=${VendorTabsType.Requests}`,
    VENDORS: `/vendor-management?activeTab=${VendorTabsType.Vendors}`,
    INFO: `/vendor-management/info`,
  },
  CONCIERGE: `/concierge`,
  MENTORS: `/mentors`,
  USERS_MANAGEMENT: {
    HOME: '/users-management',
    USERS: `/users-management?activeTab=${UsersTabsType.Users}`,
  },
  FAQS_MANAGEMENT: {
    HOME: '/faqs',
    FAQS: `/faqs?activeTab=${FaqsTabsType.Faq}`,
    CATEGORIES_OF_FAQS: `/faqs?activeTab=${FaqsTabsType.Category_Of_Faq}`,
  },
  ATTRIBUTES_MANAGEMENT: {
    HOME: '/rating-attributes',
    PRODUCT: `/rating-attributes?activeTab=${AssestTypes.PRODUCT}`,
    EXPERIENCE: `/rating-attributes?activeTab=${AssestTypes.EXPERIENCE}`,
    TRAINING: `/rating-attributes?activeTab=${AssestTypes.TRAINING}`,
  },
  ASSET_MANAGMENT: {
    HOME: '/asset-managment',
    EXPIRIENCE: `/asset-managment?activeTab=${AssestTypes.EXPERIENCE}`,
    TRAININGS: `/asset-managment?activeTab=${AssestTypes.TRAINING}`,
    PRODUCTS: `/asset-managment?activeTab=${AssestTypes.PRODUCT}`,
    ADDONSERVICES: '/asset-managment?activeTab=addOnServices',
    PRODUCT: {
      HOME: '/asset-managment/product',
      info: `/asset-managment/product/:slug?activeTab=${AssetTabsType.info}`,
      schedule: `/asset-managment/product/:slug?activeTab=${AssetTabsType.schedule}`,
      pricingOption: `/asset-managment/product/:slug?activeTab=${AssetTabsType.pricing_option}`,
      booking: `/asset-managment/product/:slug?activeTab=${AssetTabsType.booking}`,
      review_rating: `/asset-managment/product/:slug?activeTab=${AssetTabsType.review_rating}`,
      sharing: `/asset-managment/product/:slug?activeTab=${AssetTabsType.sharing}`,
    },
    EXPERIENCE: {
      HOME: '/asset-managment/experience',
      info: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.info}`,
      schedule: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.schedule}`,
      pricingOption: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.pricing_option}`,
      booking: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.booking}`,
      review_rating: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.review_rating}`,
      sharing: `/asset-managment/experience/:slug?activeTab=${AssetTabsType.sharing}`,
    },
    TRAINING: {
      HOME: '/asset-managment/training',
      info: `/asset-managment/training/:slug?activeTab=${AssetTabsType.info}`,
      schedule: `/asset-managment/training/:slug?activeTab=${AssetTabsType.schedule}`,
      pricingOption: `/asset-managment/training/:slug?activeTab=${AssetTabsType.pricing_option}`,
      booking: `/asset-managment/training/:slug?activeTab=${AssetTabsType.booking}`,
      review_rating: `/asset-managment/training/:slug?activeTab=${AssetTabsType.review_rating}`,
      sharing: `/asset-managment/training/:slug?activeTab=${AssetTabsType.sharing}`,
    },
  },
};
