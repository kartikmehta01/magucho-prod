import * as Yup from 'yup';

import { BOOKING_VALIDATION_MESSAGE, REFUND_MODAL_VALIDATION } from './message';
import { MessageProvider, VALIDATIONS } from 'constants/validationSchema';
import {
  NUMBER,
  VALIDATION_MESSAGES,
  VENDOR_VALIDATION_MESSAGE,
} from '@/constants';

import { ALLOWED_ASSET_TYPE } from '@/components/CheckoutButton/referral.validation';
import { AssestTypes } from '@/types';
import { NumberMessageProvider } from 'lib/helper/functional';
import { PRICE_OPTION_VALIDATION_MESSAGE } from '@/features/AssetDetails/constant/message';
import { RefundRequestStatus } from '../types';
import moment from 'moment';

const optionValidation = Yup.object({
  customPriceId: Yup.string().optional(),
  priceOptionId: Yup.string()
    .uuid(PRICE_OPTION_VALIDATION_MESSAGE.ID.INVALID_ID)
    .required(PRICE_OPTION_VALIDATION_MESSAGE.ID.REQUIRED),
  quantity: Yup.number()
    .typeError(PRICE_OPTION_VALIDATION_MESSAGE.PRICE.REQUIRED)
    .required(PRICE_OPTION_VALIDATION_MESSAGE.PRICE.REQUIRED)
    .min(NUMBER.ONE, PRICE_OPTION_VALIDATION_MESSAGE.PRICE.MIN),
});

export const BOOKING_ACTION_VALIDATION = Yup.object().shape(
  {
    isCertificate: Yup.boolean().optional(),
    remarks: Yup.string().when(['remarks'], ([value]) => {
      if (value) {
        return Yup.string()
          .min(
            VALIDATIONS.BOOKING.REMARKS.MIN,
            MessageProvider({ minValue: VALIDATIONS.BOOKING.REMARKS.MIN }),
          )
          .max(
            VALIDATIONS.BOOKING.REMARKS.MAX,
            MessageProvider({ maxValue: VALIDATIONS.BOOKING.REMARKS.MAX }),
          );
      } else {
        return Yup.string().optional();
      }
    }),
    notify: Yup.boolean().optional(),
    isPublic: Yup.boolean().optional(),
    isDownloadable: Yup.boolean().optional(),
    fullName: Yup.string().when(['isCertificate'], {
      is: (value: boolean) => value === true,
      then: (schema) =>
        schema
          .required(MessageProvider({ required: true, key: 'Full Name' }))
          .min(
            VALIDATIONS.FULL_NAME.MIN,
            MessageProvider({ minValue: VALIDATIONS.FULL_NAME.MIN }),
          )
          .max(
            VALIDATIONS.FULL_NAME.MAX,
            MessageProvider({ maxValue: VALIDATIONS.FULL_NAME.MAX }),
          ),
      otherwise: (schema) => schema.optional(),
    }),
  },
  [['remarks', 'remarks']],
);

export const BOOKING_CANCELLATION_VALIDATION = Yup.object({
  comments: Yup.string()
    .required(MessageProvider({ required: true, key: 'Message' }))
    .min(
      VALIDATIONS.BOOKING_CANCELLATION.CANCELLATION_REMARKS.MIN,
      MessageProvider({
        minValue: VALIDATIONS.BOOKING_CANCELLATION.CANCELLATION_REMARKS.MIN,
      }),
    )
    .max(
      VALIDATIONS.BOOKING_CANCELLATION.CANCELLATION_REMARKS.MAX,
      MessageProvider({
        maxValue: VALIDATIONS.BOOKING_CANCELLATION.CANCELLATION_REMARKS.MAX,
      }),
    ),
});

export const BOOKING_REFUND_ACTION_VALIDATION = Yup.object({
  isApprovedModal: Yup.string(),
  message: Yup.string()
    .required(MessageProvider({ required: true, key: 'Message' }))
    .min(
      VALIDATIONS.BOOKING.REFUNDS.MESSAGE.MIN,
      MessageProvider({ minValue: VALIDATIONS.BOOKING.REFUNDS.MESSAGE.MIN }),
    )
    .max(
      VALIDATIONS.BOOKING.REFUNDS.MESSAGE.MAX,
      MessageProvider({ maxValue: VALIDATIONS.BOOKING.REFUNDS.MESSAGE.MAX }),
    ),
  percentageApproved: Yup.number().when(['isApprovedModal'], ([value]) => {
    if (
      value === RefundRequestStatus.ISSUE_CLOSED_WITH_REFUND ||
      value === RefundRequestStatus.DISPUTE_CLOSED_WITH_REFUND
    ) {
      return Yup.number()
        .integer(REFUND_MODAL_VALIDATION.PERCENTAGE.INTEGER)
        .typeError(REFUND_MODAL_VALIDATION.PERCENTAGE.REQUIRED)
        .required(REFUND_MODAL_VALIDATION.PERCENTAGE.REQUIRED)
        .min(NUMBER.ONE, REFUND_MODAL_VALIDATION.PERCENTAGE.MIN)
        .max(NUMBER.ONE_HUNDRED, REFUND_MODAL_VALIDATION.PERCENTAGE.MAX);
    } else {
      return Yup.number().optional();
    }
  }),
});

export const BOOKING_REFUND_VALIDATION = Yup.object({
  message: Yup.string()
    .required(MessageProvider({ required: true, key: 'Message' }))
    .min(
      VALIDATIONS.BOOKING.REFUNDS.MESSAGE.MIN,
      MessageProvider({ minValue: VALIDATIONS.BOOKING.REFUNDS.MESSAGE.MIN }),
    )
    .max(
      VALIDATIONS.BOOKING.REFUNDS.MESSAGE.MAX,
      MessageProvider({ maxValue: VALIDATIONS.BOOKING.REFUNDS.MESSAGE.MAX }),
    ),
});

const productBooking = Yup.object({
  slug: Yup.string().required(BOOKING_VALIDATION_MESSAGE.PRODUCT_SLUG.REQUIRED),
  quantity: Yup.number()
    .typeError(BOOKING_VALIDATION_MESSAGE.PRODUCT_QUANTITY.REQUIRED)
    .required(BOOKING_VALIDATION_MESSAGE.PRODUCT_QUANTITY.REQUIRED)
    .min(NUMBER.ONE, BOOKING_VALIDATION_MESSAGE.PRODUCT_QUANTITY.MIN),
});

export const BOOKING_VALIDATION = Yup.object().shape(
  {
    assetType: Yup.string().trim().oneOf(ALLOWED_ASSET_TYPE),
    assetId: Yup.string()
      .uuid(BOOKING_VALIDATION_MESSAGE.ID.INVALID_ID)
      .required(),
    scheduleId: Yup.string()
      .uuid(BOOKING_VALIDATION_MESSAGE.ID.INVALID_ID)
      .when('assetType', ([assetType], schema) => {
        return assetType !== AssestTypes.PRODUCT
          ? schema.required(BOOKING_VALIDATION_MESSAGE.ID.REQUIRED)
          : schema.optional();
      }),
    slotId: Yup.string()
      .uuid(BOOKING_VALIDATION_MESSAGE.ID.INVALID_ID)
      .when('assetType', ([assetType], schema) => {
        return assetType !== AssestTypes.PRODUCT
          ? schema.required(BOOKING_VALIDATION_MESSAGE.ID.REQUIRED)
          : schema.optional();
      }),
    options: Yup.array(optionValidation).required(
      BOOKING_VALIDATION_MESSAGE.OPTIONS.REQUIRED,
    ),
    products: Yup.array(productBooking).when(
      'assetType',
      ([assetType], schema) => {
        return assetType === AssestTypes.PRODUCT
          ? schema.required()
          : schema.optional();
      },
    ),
    startDate: Yup.string().when('assetType', ([assetType], schema) => {
      return assetType === AssestTypes.PRODUCT
        ? schema.required(VENDOR_VALIDATION_MESSAGE.START_DATE.REQUIRED)
        : schema.optional();
    }),
    endDate: Yup.string().when('assetType', ([assetType], schema) => {
      return assetType === AssestTypes.PRODUCT
        ? schema.required(VENDOR_VALIDATION_MESSAGE.END_DATE.REQUIRED)
        : schema.optional();
    }),
    email: Yup.string()
      .matches(VALIDATIONS.EMAIL.REGEX, 'Invalid Email')
      .max(
        VALIDATIONS.EMAIL.MAX,
        MessageProvider({ maxValue: VALIDATIONS.EMAIL.MAX }),
      )
      .required(MessageProvider({ required: true, key: 'Email' })),
    countryCode: Yup.string().required(
      BOOKING_VALIDATION_MESSAGE.COUNTRY_CODE.REQUIRED,
    ),
    contactNumber: Yup.string()
      .required(MessageProvider({ required: true, key: 'Contact Number' }))
      .min(
        VALIDATIONS.VENDOR_ONBOARDING.CONTACT_NUMBER.MIN,
        VALIDATION_MESSAGES.PHONE.MIN,
      )
      .max(
        VALIDATIONS.VENDOR_ONBOARDING.CONTACT_NUMBER.MAX,
        VALIDATION_MESSAGES.PHONE.MAX,
      )
      .matches(
        VALIDATIONS.VENDOR_ONBOARDING.CONTACT_NUMBER.REGEX,
        VALIDATION_MESSAGES.PHONE.INVALID,
      ),
    billingFirstName: Yup.string()
      .min(NUMBER.THREE, VALIDATION_MESSAGES.MIN)
      .required(MessageProvider({ required: true, key: 'Billing First Name' })),
    billingLastName: Yup.string().when(
      ['billingLastName'],
      ([billingLastName]) => {
        if (billingLastName) {
          return Yup.string()
            .required(
              MessageProvider({ required: true, key: 'Billing First Name' }),
            )
            .min(
              VALIDATIONS.LAST_NAME.MIN,
              MessageProvider({ minValue: VALIDATIONS.LAST_NAME.MIN }),
            )
            .max(
              VALIDATIONS.LAST_NAME.MAX,
              MessageProvider({ maxValue: VALIDATIONS.LAST_NAME.MAX }),
            );
        } else {
          return Yup.string().nullable().optional();
        }
      },
    ),
    billingAddress1: Yup.string()
      .required(MessageProvider({ required: true, key: 'Billing Address' }))
      .min(
        VALIDATIONS.CREATE_ASSET.STEP4.address.MIN,
        MessageProvider({
          minValue: VALIDATIONS.CREATE_ASSET.STEP4.address.MIN,
        }),
      )
      .max(
        VALIDATIONS.CREATE_ASSET.STEP4.address.MAX,
        MessageProvider({
          maxValue: VALIDATIONS.CREATE_ASSET.STEP4.address.MAX,
        }),
      ),
    billingAddress2: Yup.string()
      .notRequired()
      .test(
        'valid-address',
        BOOKING_VALIDATION_MESSAGE.COMMENT.MIN,
        function (value) {
          if (value && value.length > 0) {
            return Yup.string()
              .min(
                VALIDATIONS.CREATE_ASSET.STEP4.locality.MIN,
                MessageProvider({
                  minValue: VALIDATIONS.CREATE_ASSET.STEP4.locality.MIN,
                }),
              )
              .max(
                VALIDATIONS.CREATE_ASSET.STEP4.locality.MAX,
                MessageProvider({
                  maxValue: VALIDATIONS.CREATE_ASSET.STEP4.locality.MAX,
                }),
              )
              .isValidSync(value);
          }
          return true;
        },
      ),
    billingCity: Yup.string().required(
      BOOKING_VALIDATION_MESSAGE.CITY.REQUIRED,
    ),
    billingState: Yup.string().required(
      BOOKING_VALIDATION_MESSAGE.STATE.REQUIRED,
    ),
    billingCountry: Yup.string().required(
      BOOKING_VALIDATION_MESSAGE.COUNTRY.REQUIRED,
    ),
    billingPostalCode: Yup.string()
      .matches(/^[1-9]{1}[0-9]{2}\s{0,1}[0-9]{3}$/, 'Invalid postal code')
      .required(BOOKING_VALIDATION_MESSAGE.POSTAL_CODE.REQUIRED),
    isGift: Yup.boolean().optional(),
    comment: Yup.string().when(['comment'], ([comment]) => {
      if (comment) {
        return Yup.string()
          .min(
            VALIDATIONS.BOOKING.COMMENTS.MIN,
            MessageProvider({ minValue: VALIDATIONS.BOOKING.COMMENTS.MIN }),
          )
          .max(
            VALIDATIONS.BOOKING.COMMENTS.MAX,
            MessageProvider({ maxValue: VALIDATIONS.BOOKING.COMMENTS.MAX }),
          );
      } else {
        return Yup.string().nullable().optional();
      }
    }),
  },
  [
    ['billingLastName', 'billingLastName'],
    ['comment', 'comment'],
  ],
);
export const BookingFiltersValidation = Yup.object({
  search: Yup.string().optional(),
  fullName: Yup.string().optional(),
  assetType: Yup.string()
    .default(undefined)
    .transform((curr, orig) => (orig === '' ? undefined : curr))
    .optional()
    .oneOf(ALLOWED_ASSET_TYPE),
  status: Yup.string().optional(),
  bookingDateRange: Yup.string().optional(),
  bookingStartDate: Yup.string().when(
    'bookingDateRange',
    ([bookingDateRange], schema) => {
      return bookingDateRange === 'CUSTOM' ? schema.optional() : schema;
    },
  ),
  bookingEndDate: Yup.string().when(
    'bookingStartDate',
    ([bookingStartDate], schema) => {
      return bookingStartDate
        ? schema.test(
            'is-greater-than-start',
            'End date must be less than start date',
            (value) => {
              if (!value) {
                return true;
              }
              return moment(value).isSameOrAfter(moment(bookingStartDate));
            },
          )
        : schema.optional();
    },
  ),
  scheduleDateRange: Yup.string().optional(),
  scheduleStartDate: Yup.string().when(
    'scheduleDateRange',
    ([scheduleDateRange], schema) => {
      return scheduleDateRange === 'CUSTOM' ? schema.optional() : schema;
    },
  ),
  scheduleEndDate: Yup.string().when(
    'scheduleStartDate',
    ([scheduleStartDate], schema) => {
      return scheduleStartDate
        ? schema.test(
            'is-greater-than-start',
            'Schedule End date must be less than schedule start date',
            (value) => {
              if (!value) {
                return true;
              }
              return moment(value).isSameOrAfter(moment(scheduleStartDate));
            },
          )
        : schema.optional();
    },
  ),
});
