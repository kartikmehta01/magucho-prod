import {
  AssetSearchReqBody,
  AssetSearchResult,
} from '@/features/AssetSearch/types';

import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { Response } from '@/types';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';

export const assetSearchAPI = createApi({
  reducerPath: 'Search',
  baseQuery,
  endpoints: (builder) => ({
    searchAsset: builder.mutation({
      query: (body: AssetSearchReqBody) => ({
        url: `${APIS_ENDPOINTS.assetSearch}`,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const { useSearchAssetMutation } = assetSearchAPI;
