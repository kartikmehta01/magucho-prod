import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { VendorOnboardingForm } from '@/features/vendor/types';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import { User } from 'types/user';
import { BaseFilter } from 'types/asset';
import { buildUrlWithFilters } from 'lib/helper/functional';
import { TableSortValueType } from 'types/table';
import { Response } from '@/types';

export interface VendorResp {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
}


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
    getVendors: builder.mutation<Response<VendorResp[]>, {
        search?: string;
        page?: number;
        limit?: number;
        where?: BaseFilter;
        sort?: TableSortValueType;
    }>({
      query: ({ search, page, limit, where, sort }) => ({
        url: `${APIS_ENDPOINTS.vendor.GET_ALL}?${buildUrlWithFilters({
          search,
          page,
          limit,
          where,
          sort,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),

  }),
});

export const { useOnboardingMutation, useGetVendorsMutation } = VendorAPI;
