import { RequestListingItem, VendorListingItem } from '@/features/admin/types';

import { APIS_ENDPOINTS } from '@/constants';
import { BaseFilter } from 'types/asset';
import { CookieValueTypes } from 'cookies-next';
import { Response } from 'types/response';
import { baseQuery } from '..';
import { buildUrlWithFilters } from 'lib/helper/functional';
import { createApi } from '@reduxjs/toolkit/query/react';

export const VendorManagementApi = createApi({
  reducerPath: 'VendorManagementApi',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    getFilteredRequests: builder.mutation<
      Response<RequestListingItem[]>,
      BaseFilter
    >({
      query: ({ search, page, limit, searchColumns, where, sort }) => ({
        url: `${
          APIS_ENDPOINTS.adminApiEndpoints.REQUESTS
        }?${buildUrlWithFilters({
          page,
          search,
          limit,
          searchColumns,
          where,
          sort,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getFilteredVendors: builder.mutation<
      Response<VendorListingItem[]>,
      BaseFilter
    >({
      query: ({ page, search, limit, searchColumns, where, sort }) => ({
        url: `${
          APIS_ENDPOINTS.adminApiEndpoints.VENDORS.HOME
        }?${buildUrlWithFilters({
          page,
          search,
          limit,
          searchColumns,
          where,
          sort,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    updateRequestStatus: builder.mutation({
      query: ({
        id,
        status,
      }: {
        id: string | CookieValueTypes;
        status?: string;
      }) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.REQUESTS}/${id}/${status}`,
        method: 'PATCH',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    updateVendorStatus: builder.mutation({
      query: ({
        id,
        status,
        hasExistingBookingsCheck,
      }: {
        id: string;
        status?: boolean;
        hasExistingBookingsCheck?: boolean;
      }) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.VENDORS.STATUS.replace(
          ':id',
          id,
        )}`,
        method: 'PATCH',
        body: { isActive: status, hasExistingBookingsCheck },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useGetFilteredRequestsMutation,
  useGetFilteredVendorsMutation,
  useUpdateRequestStatusMutation,
  useUpdateVendorStatusMutation,
} = VendorManagementApi;
