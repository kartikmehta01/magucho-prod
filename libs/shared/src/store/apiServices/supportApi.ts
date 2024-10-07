import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { SupportForm } from '@/types';
import { baseQuery } from './';
import { createApi } from '@reduxjs/toolkit/query/react';

export const supportAPI = createApi({
  reducerPath: 'Support',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    supportForm: builder.mutation({
      query: ({
        body,
        xRecaptchaToken,
      }: {
        body: SupportForm;
        xRecaptchaToken?: string;
      }) => ({
        url: APIS_ENDPOINTS.supportRequest,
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

export const { useSupportFormMutation } = supportAPI;
