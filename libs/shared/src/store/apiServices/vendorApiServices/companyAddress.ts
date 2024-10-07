import { APIS_ENDPOINTS } from '@/constants';
import { baseQuery } from '..';
import { companyAddress } from '@/components/CompanyAddresses';
import { createApi } from '@reduxjs/toolkit/query/react';

export const companyAddressApi = createApi({
  reducerPath: 'companyAddressApi',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    getCompanyAddresses: builder.mutation({
      query: ({ id }) => ({
        url: `${APIS_ENDPOINTS.vendorApiEndpoints.companyAddresses.HOME.replace(
          ':id',
          id,
        )}`,
        method: 'GET',
      }),
    }),
    createCompanyAddress: builder.mutation({
      query: (body: companyAddress) => ({
        url: `${APIS_ENDPOINTS.vendorApiEndpoints.companyAddresses.CREATE}`,
        method: 'POST',
        body: body,
      }),
    }),
    updateCompanyAddress: builder.mutation({
      query: ({ id, body }: { id: string; body: companyAddress }) => ({
        url: `${APIS_ENDPOINTS.vendorApiEndpoints.companyAddresses.CREATE}/${id}`,
        method: 'PATCH',
        body: body,
      }),
    }),
    deleteCompanyAddress: builder.mutation({
      query: (id: string) => ({
        url: `${APIS_ENDPOINTS.vendorApiEndpoints.companyAddresses.CREATE}/${id}`,
        method: 'DELETE',
      }),
    }),
  }),
});

export const {
  useGetCompanyAddressesMutation,
  useCreateCompanyAddressMutation,
  useUpdateCompanyAddressMutation,
  useDeleteCompanyAddressMutation,
} = companyAddressApi;
