import { AssetFilter, Response } from '@/types';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { WishlistItem } from '@/features/wishlist/types';
import { baseQuery } from '.';
import { buildUrlWithFilters } from 'lib/helper/functional';
import { createApi } from '@reduxjs/toolkit/query/react';

const DeleteKey = (body: any, key: string) => {
  delete body[key];
  return body;
};
export const wishlistAPI = createApi({
  reducerPath: 'wishlistApi',
  baseQuery,
  endpoints: (builder) => ({
    addWishlistItem: builder.mutation({
      query: (body: { url?: string }) => ({
        url: body.url ?? '',
        method: 'POST',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteWishlistItem: builder.mutation({
      query: (body: { url?: string }) => ({
        url: body.url ?? '',
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getFilteredWishlistItems: builder.mutation<
      Response<WishlistItem[]>,
      AssetFilter
    >({
      query: ({ assetType, pageSize, page, assetId }) => ({
        url: `${APIS_ENDPOINTS.wishList.HOME}?${buildUrlWithFilters({
          assetType,
          pageSize,
          page,
          assetId,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useAddWishlistItemMutation,
  useDeleteWishlistItemMutation,
  useGetFilteredWishlistItemsMutation,
} = wishlistAPI;
