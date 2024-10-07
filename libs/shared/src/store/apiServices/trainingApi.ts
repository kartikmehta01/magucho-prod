import { AssetFilter, Response } from '@/types';

import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { TrainingListingItem } from '@/features/training/types';
import { baseQuery } from '.';
import { buildUrlWithFilters } from '../../lib/helper/functional';
import { createApi } from '@reduxjs/toolkit/query/react';

export const trainingAPI = createApi({
  reducerPath: 'Training',
  baseQuery,
  endpoints: (builder) => ({
    getTrainingDetails: builder.mutation({
      query: ({ slug }) => ({
        url: `${APIS_ENDPOINTS.trainingApiEndpoints.HOME}/${slug}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getFilteredTraining: builder.mutation<
      Response<TrainingListingItem[]>,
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
        state,
        city,
        startDate,
        endDate,
        showExpired,
      }) => ({
        url: `${APIS_ENDPOINTS.trainingApiEndpoints.HOME}?${buildUrlWithFilters(
          {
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
            state,
            city,
            startDate,
            endDate,
            showExpired,
          },
        )}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getTableTraining: builder.mutation<
      Response<TrainingListingItem[]>,
      AssetFilter
    >({
      query: ({ page, pageSize, sort, where }) => ({
        url: `${
          APIS_ENDPOINTS.trainingApiEndpoints.HOME_FIND
        }?${buildUrlWithFilters({ where, page, pageSize, sort })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useGetTrainingDetailsMutation,
  useGetFilteredTrainingMutation,
  useGetTableTrainingMutation,
} = trainingAPI;
