import { CategoryItem, CategorySortType, Response } from '@/types';
import { CategoryItemWithId, EditCatRespType } from '@/types';

import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { OptionsProps } from '@/elements/Select';
import { baseQuery } from '.';
import { buildUrlWithFilters } from 'lib/helper/functional';
import { createApi } from '@reduxjs/toolkit/query/react';

export const categoryAPI = createApi({
  reducerPath: 'Categories',
  baseQuery,
  endpoints: (builder) => ({
    categoriesBySlug: builder.query<Response<CategoryItem>, { slug: string }>({
      query: ({ slug }) =>
        `${APIS_ENDPOINTS.categoriesBySlug.replace('slug', slug)}`,
    }),
    getCategoriesListing: builder.query<
      Response<CategoryItem[]>,
      {
        limit?: number;
        page?: number;
        sort?: CategorySortType;
        search?: string;
      }
    >({
      query: ({ limit, sort, search, page }) => {
        const params = {
          search,
          page,
          limit: limit,
          sort,
        };
        const queryString = Object.keys(params)
          .map((key) => {
            const value = params[key as keyof typeof params];
            if (value !== undefined && value !== null) {
              return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
            }
            return '';
          })
          .filter(Boolean)
          .join('&');

        if (queryString.length > 0) {
          return `${APIS_ENDPOINTS.allCategories}?${queryString}`;
        }
        return `${APIS_ENDPOINTS.allCategories}`;
      },
    }),
    createCategory: builder.mutation({
      query: ({ wantDataOnly, body }) => ({
        url: `${APIS_ENDPOINTS.categories}`,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      transformResponse: async (
        baseQueryReturnValue:
          | Response<CategoryItemWithId[]>
          | Promise<Response<CategoryItemWithId[]>>,
        meta,
        arg,
      ): Promise<CategoryItemWithId[] | Response<CategoryItemWithId[]>> => {
        const resp = await Promise.resolve(baseQueryReturnValue);
        if (arg.wantDataOnly && resp.data) {
          return resp.data;
        } else if (!arg.wantDataOnly) {
          return resp;
        } else {
          return [];
        }
      },
    }),
    getCategoriesWithId: builder.mutation({
      query: ({ wantDataOnly, page, limit, where, sort }) => ({
        url: `${APIS_ENDPOINTS.categories}?${buildUrlWithFilters({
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
      transformResponse: async (
        baseQueryReturnValue:
          | Response<CategoryItemWithId[]>
          | Promise<Response<CategoryItemWithId[]>>,
        meta,
        arg,
      ): Promise<CategoryItemWithId[] | Response<CategoryItemWithId[]>> => {
        const resp = await Promise.resolve(baseQueryReturnValue);
        if (arg.wantDataOnly && resp.data) {
          return resp.data;
        } else if (!arg.wantDataOnly) {
          return resp;
        } else {
          return [];
        }
      },
    }),
    editCategory: builder.mutation({
      query: ({ wantDataOnly, id, body }) => ({
        url: `${APIS_ENDPOINTS.categories}/${id}`,
        method: 'PATCH',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      transformResponse: async (
        baseQueryReturnValue:
          | Response<EditCatRespType>
          | Promise<Response<EditCatRespType>>,
        meta,
        arg,
      ): Promise<EditCatRespType | Response<EditCatRespType>> => {
        const resp = await Promise.resolve(baseQueryReturnValue);
        if (arg.wantDataOnly && resp.data) {
          return resp.data;
        } else {
          return resp;
        }
      },
    }),
    getCategoryOptions: builder.mutation<Response<OptionsProps[]>, {}>({
      query: () => ({
        url: `${APIS_ENDPOINTS.allCategoriesOptions}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteCategory: builder.mutation({
      query: ({ wantDataOnly, id }) => ({
        url: `${APIS_ENDPOINTS.categories}/${id}`,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      transformResponse: async (
        baseQueryReturnValue:
          | Response<EditCatRespType>
          | Promise<Response<EditCatRespType>>,
        meta,
        arg,
      ): Promise<EditCatRespType | Response<EditCatRespType>> => {
        const resp = await Promise.resolve(baseQueryReturnValue);
        if (arg.wantDataOnly && resp.data) {
          return resp.data;
        } else {
          return resp;
        }
      },
    }),
    enableCategory: builder.mutation({
      query: ({ wantDataOnly, id, isEnabled }) => ({
        url: `${APIS_ENDPOINTS.categories}/${id}/enable`,
        method: 'PATCH',
        body: { isEnabled },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
      }),
      transformResponse: async (
        baseQueryReturnValue:
          | Response<EditCatRespType>
          | Promise<Response<EditCatRespType>>,
        meta,
        arg,
      ): Promise<EditCatRespType | Response<EditCatRespType>> => {
        const resp = await Promise.resolve(baseQueryReturnValue);
        if (arg.wantDataOnly && resp.data) {
          return resp.data;
        } else {
          return resp;
        }
      },
    }),
  }),
});

export const {
  useCategoriesBySlugQuery,
  useGetCategoriesListingQuery,
  useGetCategoriesWithIdMutation,
  useEditCategoryMutation,
  useGetCategoryOptionsMutation,
  useDeleteCategoryMutation,
  useCreateCategoryMutation,
  useEnableCategoryMutation,
} = categoryAPI;
