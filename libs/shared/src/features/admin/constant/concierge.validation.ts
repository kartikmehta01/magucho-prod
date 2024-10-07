import { NUMBER } from 'constants/number';
import * as Yup from 'yup';
import { CONCIERGE_VALIDATION_MESSAGE } from './message';
export const UPDATE_CONCIERGE_STATUS = Yup.object({
  status: Yup.string().required(CONCIERGE_VALIDATION_MESSAGE.STATUS.REQUIRED),
  notifyUser: Yup.boolean().optional(),
  remarks: Yup.string()
    .required(CONCIERGE_VALIDATION_MESSAGE.REMARKS.REQUIRED)
    .min(NUMBER.FIVE, CONCIERGE_VALIDATION_MESSAGE.REMARKS.MIN)
    .max(NUMBER.ONE_HUNDRED, CONCIERGE_VALIDATION_MESSAGE.REMARKS.MAX),
});
