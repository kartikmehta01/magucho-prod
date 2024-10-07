import * as Yup from 'yup';

import {
  AssestTypes,
  ReferralRequestStatus,
  ReferralSourceType,
} from '@/types';
import { NUMBER } from '@/constants';
import { MessageProvider, VALIDATIONS } from 'constants/validationSchema';

const MinCharMessage = (number: number) =>
  `Minimum ${number} characters mandatory.`;

const MaxCharMessage = (number: number) =>
  `Maximum ${number} characters allowed.`;

export const VALIDATION_MESSAGE = {
  MESSAGE: {
    MIN: MinCharMessage(NUMBER.FIVE),
    MAX: MaxCharMessage(NUMBER.TWO_HUNDRED),
    REQUIRED: 'Message is mandatory.',
  },
  ID: {
    INVALID_ID: 'Invalid category ID.',
    REQUIRED: 'Id is mandatory.',
  },
  ASSET_ID: {
    INVALID_ID: 'Invalid Asset ID.',
    REQUIRED: 'Asset id is mandatory.',
  },
};

export const ALLOWED_ASSET_TYPE = [...Object.values(AssestTypes)];
export const ALLOWED_REQUEST_STATUS = [...Object.values(ReferralRequestStatus)];
export const ALLOWED_SOURCE_TYPE = [...Object.values(ReferralSourceType)];

export const CREATE_REFERRAL_REQ = Yup.object({
  source: Yup.string().trim().oneOf(ALLOWED_SOURCE_TYPE),
  message: Yup.string()
    .required(MessageProvider({ required: true, key: 'Message' }))
    .min(
      VALIDATIONS.REFERRAL.MESSAGE.MIN,
      MessageProvider({ minValue: VALIDATIONS.REFERRAL.MESSAGE.MIN }),
    )
    .max(
      VALIDATIONS.REFERRAL.MESSAGE.MAX,
      MessageProvider({ maxValue: VALIDATIONS.REFERRAL.MESSAGE.MAX }),
    ),
  referralCode: Yup.string().optional(),
});
