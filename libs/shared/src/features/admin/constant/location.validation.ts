import * as Yup from 'yup';
import { LocationInputList, VENDOR_VALIDATION_MESSAGE } from '@/constants';

export const CREATE_SERVICE_LOCATION = Yup.object({
  location: LocationInputList.required(
    VENDOR_VALIDATION_MESSAGE.PRIMARY_LOCATION.REQUIRED,
  ),
});
