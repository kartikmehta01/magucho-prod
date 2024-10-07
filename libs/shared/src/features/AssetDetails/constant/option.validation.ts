import * as Yup from 'yup';

import { DayStatus, SlotDayStatus } from '../types';
import { MessageProvider, VALIDATIONS } from 'constants/validationSchema';
import {
  NUMBER,
  TIME_FORMAT,
  TIME_WITH_SEC,
  TIME_WITH_SEC_FORMAT,
  VENDOR_VALIDATION_MESSAGE,
} from '@/constants';
import {
  PRICE_OPTION_VALIDATION_MESSAGE,
  SCHEDULE_TYPE_VALIDATION_MESSAGE,
  SLOT_OPTION_VALIDATION_MESSAGE,
} from './message';

import { NULLABLE_TIME } from './static';
import { NumberMessageProvider } from 'lib/helper/functional';
import moment from 'moment';

export const IMAGE_JPEG = 'image/jpeg';
export const ALLOWED_DAY_STATUS_TYPE = [...Object.values(DayStatus)];
export const ALLOWED_SLOT_DAY_STATUS_TYPE = [...Object.values(SlotDayStatus)];

export const ASSET_SCHDULE = Yup.object({
  startDate: Yup.string().required(
    VENDOR_VALIDATION_MESSAGE.START_DATE.REQUIRED,
  ),
  endDate: Yup.string().required(VENDOR_VALIDATION_MESSAGE.END_DATE.REQUIRED),
});

export const SLOT_SCHEDULE = Yup.object({
  startDate: Yup.string().required(
    VENDOR_VALIDATION_MESSAGE.START_DATE.REQUIRED,
  ),
  endDate: Yup.string().optional(),
  status: Yup.string().trim().oneOf(ALLOWED_DAY_STATUS_TYPE).required(),
});

export const SCHDULE_TYPE = Yup.object({
  isMultiday: Yup.boolean().required(
    SCHEDULE_TYPE_VALIDATION_MESSAGE.IS_MULTIDAY.REQUIRED,
  ),
  isRecurring: Yup.boolean().required(
    SCHEDULE_TYPE_VALIDATION_MESSAGE.IS_RECURRING.REQUIRED,
  ),
  duration: Yup.number()
    .typeError(NumberMessageProvider('duration'))
    .optional()
    .when('isMultiday', ([isMultiday], schema) => {
      return isMultiday
        ? schema.min(2, 'Must be greator than 1')
        : schema.min(1, 'Must be 1 day only');
    }),
});

const optionValidation = Yup.object({
  id: Yup.string()
    .uuid(PRICE_OPTION_VALIDATION_MESSAGE.ID.INVALID_ID)
    .optional(),
  priceOptionId: Yup.string()
    .uuid(PRICE_OPTION_VALIDATION_MESSAGE.ID.INVALID_ID)
    .required(PRICE_OPTION_VALIDATION_MESSAGE.ID.REQUIRED),
  price: Yup.number()
    .typeError(NumberMessageProvider('price'))
    .required(PRICE_OPTION_VALIDATION_MESSAGE.PRICE.REQUIRED)
    .min(NUMBER.ONE, PRICE_OPTION_VALIDATION_MESSAGE.PRICE.MIN),
  isActive: Yup.boolean().optional(),
});

export const EDIT_OPTIONS = Yup.object({
  id: Yup.string()
    .uuid(PRICE_OPTION_VALIDATION_MESSAGE.ID.INVALID_ID)
    .optional(),
  date: Yup.string().optional(),
  status: Yup.string().trim().oneOf(ALLOWED_DAY_STATUS_TYPE),
  priceOptions: Yup.array(optionValidation).optional(),
});

export const EDIT_SCHEULED_SLOT_OPTIONS = Yup.object({
  id: Yup.string()
    .uuid(PRICE_OPTION_VALIDATION_MESSAGE.ID.INVALID_ID)
    .optional(),
  isAllDay: Yup.boolean().optional(),
  startTime: Yup.mixed().when('isAllDay', ([isAllDay], schema) => {
    return isAllDay
      ? schema.optional().nullable()
      : schema
          .required(SLOT_OPTION_VALIDATION_MESSAGE.START_TIME.REQUIRED)
          .test(
            'is-24-hour-format',
            SLOT_OPTION_VALIDATION_MESSAGE.START_TIME.INVALID_DATE,
            (value) => {
              const isValidFormat =
                moment(value, TIME_FORMAT, true).isValid() ||
                moment(value, TIME_WITH_SEC, true).isValid() ||
                moment(value, TIME_WITH_SEC_FORMAT, true).isValid();
              return isValidFormat;
            },
          );
  }),
  endTime: Yup.mixed()
    .optional()
    .nullable()
    .when('startTime', (startTime, schema) => {
      return startTime
        ? schema
            .test(
              'is-24-hour-format',
              SLOT_OPTION_VALIDATION_MESSAGE.END_TIME.INVALID_DATE,
              (value) => {
                if (!value) {
                  return true;
                }
                if (value === NULLABLE_TIME) {
                  return false;
                }
                const isValidFormat =
                  moment(value, TIME_FORMAT, true).isValid() ||
                  moment(value, TIME_WITH_SEC, true).isValid() ||
                  moment(value, TIME_WITH_SEC_FORMAT, true).isValid();
                return isValidFormat;
              },
            )
            .test(
              'is-greater-than-start',
              SLOT_OPTION_VALIDATION_MESSAGE.END_TIME.WRONG,
              (value) => {
                if (!value) {
                  return true;
                }
                return moment(value, TIME_FORMAT).isAfter(
                  moment(startTime[0], TIME_FORMAT),
                );
              },
            )
        : schema;
    }),
  status: Yup.string().trim().oneOf(ALLOWED_DAY_STATUS_TYPE),
  quantity: Yup.number()
    .typeError(NumberMessageProvider('quantity'))
    .required(SLOT_OPTION_VALIDATION_MESSAGE.QUANTITY.REQUIRED)
    .min(NUMBER.ONE, SLOT_OPTION_VALIDATION_MESSAGE.QUANTITY.MIN),
  priceOptions: Yup.array(optionValidation)
    .optional()
    .test(
      'at-least-one-active',
      'At least one price option must be active.',
      function (value) {
        if (!value) return true;
        return value.some((option) => option.isActive === true);
      },
    ),
});
export const CREATE_SLOT_OPTION = Yup.object({
  name: Yup.string()
    .required(MessageProvider({ required: true, key: 'Name' }))
    .min(
      VALIDATIONS.SLOT_OPTIONS.NAME.MIN,
      MessageProvider({ minValue: VALIDATIONS.SLOT_OPTIONS.NAME.MIN }),
    )
    .max(
      VALIDATIONS.SLOT_OPTIONS.NAME.MAX,
      MessageProvider({ maxValue: VALIDATIONS.SLOT_OPTIONS.NAME.MAX }),
    ),
  isAllDay: Yup.boolean().optional(),
  startTime: Yup.mixed().when('isAllDay', ([isAllDay], schema) => {
    return isAllDay
      ? schema.optional().nullable()
      : schema
          .required(SLOT_OPTION_VALIDATION_MESSAGE.START_TIME.REQUIRED)
          .test(
            'is-24-hour-format',
            SLOT_OPTION_VALIDATION_MESSAGE.START_TIME.INVALID_DATE,
            (value) => {
              const isValidFormat =
                moment(value, TIME_FORMAT, true).isValid() ||
                moment(value, TIME_WITH_SEC, true).isValid() ||
                moment(value, TIME_WITH_SEC_FORMAT, true).isValid();
              return isValidFormat;
            },
          );
  }),
  endTime: Yup.mixed()
    .optional()
    .nullable()
    .when('startTime', (startTime, schema) => {
      return startTime
        ? schema
            .test(
              'is-24-hour-format',
              SLOT_OPTION_VALIDATION_MESSAGE.END_TIME.INVALID_DATE,
              (value) => {
                if (!value) {
                  return true;
                }
                if (value === NULLABLE_TIME) {
                  return false;
                }
                const isValidFormat =
                  moment(value, TIME_FORMAT, true).isValid() ||
                  moment(value, TIME_WITH_SEC, true).isValid() ||
                  moment(value, TIME_WITH_SEC_FORMAT, true).isValid();
                return isValidFormat;
              },
            )
            .test(
              'is-greater-than-start',
              SLOT_OPTION_VALIDATION_MESSAGE.END_TIME.WRONG,
              (value) => {
                if (!value) {
                  return true;
                }
                return moment(value, TIME_FORMAT).isAfter(
                  moment(startTime[0], TIME_FORMAT),
                );
              },
            )
        : schema;
    }),
  id: Yup.string()
    .uuid(SLOT_OPTION_VALIDATION_MESSAGE.CATEGORY_ID.INVALID_ID)
    .optional(),
  quantity: Yup.number()
    .typeError(SLOT_OPTION_VALIDATION_MESSAGE.QUANTITY.REQUIRED)
    .required(SLOT_OPTION_VALIDATION_MESSAGE.QUANTITY.REQUIRED)
    .min(NUMBER.ONE, SLOT_OPTION_VALIDATION_MESSAGE.QUANTITY.MIN),
  isDefault: Yup.boolean().optional(),
  updateExistingSchedule: Yup.boolean().optional(),
  // isDefault: Yup.boolean().required(
  //   SLOT_OPTION_VALIDATION_MESSAGE.isDefault.REQUIRED,
  // ),
});
