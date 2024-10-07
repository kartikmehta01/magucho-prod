import { AssetFilter, Response } from '@/types';
import { ProductListingItem } from '@/features/product/types';
import { buildUrlWithFilters } from '../../lib/helper/functional';

import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';

export const productAPI = createApi({
  reducerPath: 'Product',
  baseQuery,
  endpoints: (builder) => ({
    getProductDetails: builder.mutation({
      query: ({ slug }) => ({
        url: `${APIS_ENDPOINTS.productApiEndpoints.HOME}/${slug}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getFilteredProducts: builder.mutation<
      Response<ProductListingItem[]>,
      AssetFilter
    >({
      query: ({
        search,
        categories,
        minPrice,
        maxPrice,
        tags,
        locations,
        vendors,
        page,
        pageSize,
        sort,
        status,
        serviceLocation,
      }) => ({
        url: `${APIS_ENDPOINTS.productApiEndpoints.HOME}?${buildUrlWithFilters({
          search,
          categories,
          minPrice,
          maxPrice,
          tags,
          locations,
          vendors,
          page,
          pageSize,
          sort,
          status,
          serviceLocation,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const { useGetFilteredProductsMutation, useGetProductDetailsMutation } =
  productAPI;
