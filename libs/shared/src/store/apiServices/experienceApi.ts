import { AssetFilter, Response } from '@/types';

import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { ExperienceListingItem } from '@/features/experience/types';
import { baseQuery } from '.';
import { buildUrlWithFilters } from '../../lib/helper/functional';
import { createApi } from '@reduxjs/toolkit/query/react';

export const experienceAPI = createApi({
  reducerPath: 'Experience',
  baseQuery,
  endpoints: (builder) => ({
    getExperienceDetails: builder.mutation({
      query: ({ slug }) => ({
        url: `${APIS_ENDPOINTS.experienceApiEndpoints.HOME}/${slug}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getFilteredExperience: builder.mutation<
      Response<ExperienceListingItem[]>,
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
        url: `${
          APIS_ENDPOINTS.experienceApiEndpoints.HOME
        }?${buildUrlWithFilters({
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
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getTableExperiences: builder.mutation<
      Response<ExperienceListingItem[]>,
      AssetFilter
    >({
      query: ({ page, pageSize, sort, where }) => ({
        url: `${
          APIS_ENDPOINTS.experienceApiEndpoints.HOME_FIND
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
  useGetExperienceDetailsMutation,
  useGetFilteredExperienceMutation,
  useGetTableExperiencesMutation,
} = experienceAPI;
