'use client';
import { AssetFilter, Response } from '@/types';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { baseQuery } from '.';
import { buildUrlWithFilters } from 'lib/helper/functional';
import { createApi } from '@reduxjs/toolkit/query/react';
import { WaitlistResp } from '@/features/AssetDetails/types';

export const waitlistAPI = createApi({
  reducerPath: 'waitlistAPI',
  baseQuery,
  endpoints: (builder) => ({
    addWaitlistItem: builder.mutation({
      query: (body: { url?: string }) => ({
        url: body.url ?? '',
        method: 'POST',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteWaitlistItem: builder.mutation({
      query: (body: { url?: string }) => ({
        url: body.url ?? '',
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getFilteredWaitlistItems: builder.mutation<
      Response<WaitlistResp[]>,
      AssetFilter
    >({
      query: ({ pageSize, page, slotId, assetType }) => ({
        url: `${APIS_ENDPOINTS.waitlist.HOME?.replace(':slotId', slotId as string)?.replace(':type', assetType as string)}?${buildUrlWithFilters(
          {
            pageSize,
            page,
          },
        )}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useAddWaitlistItemMutation,
  useGetFilteredWaitlistItemsMutation,
  useDeleteWaitlistItemMutation,
} = waitlistAPI;
