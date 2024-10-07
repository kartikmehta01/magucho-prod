import { findTruthy } from 'lib/helper/functional';
import { VendorRegistrationHeaders } from '.';
import { Steps } from '@/features/vendor/ProfileInfo/types';

export const getHeadersAndSubHeaders = (activeStep: Steps | string) => {
  switch (activeStep) {
    case Steps.step1:
      return {
        header: VendorRegistrationHeaders.step1.header,
        subHeader: VendorRegistrationHeaders.step1.subHeader,
      };
    case Steps.step2:
      return {
        header: VendorRegistrationHeaders.step2.header,
        subHeader: VendorRegistrationHeaders.step2.subHeader,
      };
    case Steps.step3:
      return {
        header: VendorRegistrationHeaders.step3.header,
        subHeader: VendorRegistrationHeaders.step3.subHeader,
      };
  }
};

export const findFiltersCount = (obj: any, ignoreKey?: string) => {
  let truthykeys = findTruthy(obj);
  if (Object?.keys(truthykeys)?.length) {
    delete truthykeys?.bookingStartDate;
    delete truthykeys?.bookingEndDate;
    delete truthykeys?.scheduleStartDate;
    delete truthykeys?.scheduleEndDate;
  }
  let filterKeys = Object?.keys(truthykeys);
  if (
    filterKeys.length === 1 &&
    filterKeys?.some((e: string) => e === ignoreKey)
  ) {
    return 0;
  } else {
    return ignoreKey ? filterKeys.length - 1 : filterKeys.length;
  }
};
