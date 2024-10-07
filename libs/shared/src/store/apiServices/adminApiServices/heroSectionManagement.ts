import { HeroSectionItem, HeroSectionItemBody } from '@/features/admin/types';

import { APIS_ENDPOINTS } from '@/constants';
import { DeleteKey } from '../vendorApiServices/assestManagement';
import { Response } from 'types/response';
import { baseQuery } from '..';
import { buildUrlWithFilters } from 'lib/helper/functional';
import { createApi } from '@reduxjs/toolkit/query/react';

export const HeroSectionManagementApi = createApi({
  reducerPath: 'HeroSectionManagementApi',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    getHeroSectionList: builder.mutation<Response<HeroSectionItem[]>, any>({
      query: ({ page, limit, where, sort }) => ({
        url: `${
          APIS_ENDPOINTS.adminApiEndpoints.HERO_SECTION.HOME
        }?${buildUrlWithFilters({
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
    updateHeroSection: builder.mutation({
      query: (body: HeroSectionItemBody) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.HERO_SECTION.HOME}/${body.id}`,
        method: 'PATCH',
        body: DeleteKey(body, 'id'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getHeroSectionsDetails: builder.mutation({
      query: (id: string) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.HERO_SECTION.HOME}/${id}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    createHeroSectionsRequest: builder.mutation({
      query: ({ body }: { body: HeroSectionItemBody }) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.HERO_SECTION.HOME}`,
        method: 'POST',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteHeroSection: builder.mutation({
      query: (id: string) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.HERO_SECTION.HOME}/${id}`,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useUpdateHeroSectionMutation,
  useGetHeroSectionListMutation,
  useCreateHeroSectionsRequestMutation,
  useGetHeroSectionsDetailsMutation,
  useDeleteHeroSectionMutation,
} = HeroSectionManagementApi;
