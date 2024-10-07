import { APIS_ENDPOINTS } from '@/constants';
import { baseQuery } from '..';
import { createApi } from '@reduxjs/toolkit/query/react';
import { OptionsProps } from '@/elements/Select';
import { createGetRequest, transformResponse } from 'lib/helper/api.helper';

export const vendorCompanies = createApi({
  reducerPath: 'vendorCompanies',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    getVendorCompanay: builder.mutation({
      query: ({ id }) => ({
        url: `${APIS_ENDPOINTS.vendorApiEndpoints.vendorCompanies.HOME}/${id}`,
        method: 'GET',
      }),
    }),
    getBusinessIndustry: builder.mutation({
      query: ({}) => ({
        url: `${APIS_ENDPOINTS.vendorApiEndpoints.businessIndustry}`,
        method: 'GET',
      }),
    }),
    getBusinessIndustryOptions: builder.query<OptionsProps[], {}>({
      query: createGetRequest({
        endpoint: `${APIS_ENDPOINTS.vendorApiEndpoints.businessIndustry}`,
      }),
      transformResponse: transformResponse,
    }),
  }),
});

export const {
  useGetVendorCompanayMutation,
  useGetBusinessIndustryMutation,
  useGetBusinessIndustryOptionsQuery,
} = vendorCompanies;
