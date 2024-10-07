import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { VendorOnboardingForm } from '@/features/vendor/types';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';

export const VendorAPI = createApi({
  reducerPath: 'Vendor',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    onboarding: builder.mutation({
      query: ({
        body,
        xRecaptchaToken,
      }: {
        body: VendorOnboardingForm;
        xRecaptchaToken?: string;
      }) => ({
        url: APIS_ENDPOINTS.vendorOnboard,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
          'x-recaptcha-token': `${xRecaptchaToken}`,
        },
      }),
    }),
  }),
});

export const { useOnboardingMutation } = VendorAPI;
