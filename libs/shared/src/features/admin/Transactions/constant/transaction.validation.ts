import * as Yup from 'yup';

import { PAYOUT_STATUS_UPDATE_MESSAGE } from './message';

export const CONFIRM_PAYMENT_VALIDATION = Yup.object({
  paymentRemarks: Yup.string()
    .required(PAYOUT_STATUS_UPDATE_MESSAGE.PAYMENT_REFERENCE_NUMBER.REQUIRED)
    .min(5, PAYOUT_STATUS_UPDATE_MESSAGE.PAYMENT_REFERENCE_NUMBER.MIN)
    .max(250, PAYOUT_STATUS_UPDATE_MESSAGE.PAYMENT_REFERENCE_NUMBER.MAX),
  paymentMode: Yup.string().required(
    PAYOUT_STATUS_UPDATE_MESSAGE.PAYMENT_TYPE.REQUIRED,
  ),
});
export const TRANSACTION_FILTER_VALIDATION = Yup.object({
  vendor: Yup.string().optional(),
  bank: Yup.string().optional(),
});
