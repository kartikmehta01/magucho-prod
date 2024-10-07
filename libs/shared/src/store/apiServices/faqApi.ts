import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { FaqType } from '@/features/admin/types';
import { Response } from '@/types';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import { buildUrlWithFilters } from 'lib/helper/functional';

// TODO: Need to make a common transformResponse and handle two types of return response

type FaqCategory = {
  id: string;
  name: string;
};

type editFaqCategoryType = {
  name: string;
};

type categoryType = {
  name: string;
  id: string;
};

type faqEditType = {
  title: string;
  description: string;
};

export const faqApi = createApi({
  reducerPath: 'Faq',
  baseQuery,
  endpoints: (builder) => ({
    getAllFaq: builder.mutation({
      query: ({ wantDataOnly, limit, page, where, sort }) => ({
        url: `${APIS_ENDPOINTS.faq}?${buildUrlWithFilters({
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
          | Response<FaqType[]>
          | Promise<Response<FaqType[]>>,
        meta,
        arg,
      ): Promise<FaqType[] | Response<FaqType[]>> => {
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
    getAllCategoriesOfFaq: builder.mutation({
      query: ({ where, sort }) => ({
        url: `${APIS_ENDPOINTS.categoriesOfFaq}?${buildUrlWithFilters({
          where,
          sort,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    editCategoryOfFaq: builder.mutation({
      query: ({ wantDataOnly, id, body }) => ({
        url: `${APIS_ENDPOINTS.categoriesOfFaq}/${id}`,
        method: 'PATCH',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      transformResponse: async (
        baseQueryReturnValue:
          | Response<editFaqCategoryType>
          | Promise<Response<editFaqCategoryType>>,
        meta,
        arg,
      ): Promise<editFaqCategoryType | Response<editFaqCategoryType>> => {
        const resp = await Promise.resolve(baseQueryReturnValue);
        if (arg.wantDataOnly && resp.data) {
          return resp.data;
        } else {
          return resp;
        }
      },
    }),
    createCategoryOfFaq: builder.mutation({
      query: ({ wantDataOnly, body }) => ({
        url: `${APIS_ENDPOINTS.categoriesOfFaq}`,
        method: 'POST',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      transformResponse: async (
        baseQueryReturnValue:
          | Response<categoryType>
          | Promise<Response<categoryType>>,
        meta,
        arg,
      ): Promise<categoryType | Response<categoryType>> => {
        const resp = await Promise.resolve(baseQueryReturnValue);
        if (arg.wantDataOnly && resp.data) {
          return resp.data;
        } else {
          return resp;
        }
      },
    }),
    deleteCategoryOfFaq: builder.mutation({
      query: ({ wantDataOnly, id }) => ({
        url: `${APIS_ENDPOINTS.categoriesOfFaq}/${id}`,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      transformResponse: async (
        baseQueryReturnValue: Response<string> | Promise<Response<string>>,
        meta,
        arg,
      ): Promise<string | Response<string>> => {
        const resp = await Promise.resolve(baseQueryReturnValue);
        if (arg.wantDataOnly && resp.data) {
          return resp.data;
        } else {
          return resp;
        }
      },
    }),
    getAllFaqsByCategoryId: builder.mutation({
      query: ({ wantDataOnly, id }) => ({
        url: `${APIS_ENDPOINTS.faq}?where={"categoryId":"${id}"}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      transformResponse: async (
        baseQueryReturnValue:
          | Response<FaqType[]>
          | Promise<Response<FaqType[]>>,
        meta,
        arg,
      ): Promise<FaqType[] | Response<FaqType[]>> => {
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
    createFaqOfCategory: builder.mutation({
      query: ({ wantDataOnly, body }) => ({
        url: `${APIS_ENDPOINTS.faq}`,
        method: 'POST',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      transformResponse: async (
        baseQueryReturnValue:
          | Response<categoryType>
          | Promise<Response<categoryType>>,
        meta,
        arg,
      ): Promise<categoryType | Response<categoryType>> => {
        const resp = await Promise.resolve(baseQueryReturnValue);
        if (arg.wantDataOnly && resp.data) {
          return resp.data;
        } else {
          return resp;
        }
      },
    }),
    editFaqOfCategory: builder.mutation({
      query: ({ wantDataOnly, id, body }) => ({
        url: `${APIS_ENDPOINTS.faq}/${id}`,
        method: 'PATCH',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      transformResponse: async (
        baseQueryReturnValue:
          | Response<faqEditType>
          | Promise<Response<faqEditType>>,
        meta,
        arg,
      ): Promise<faqEditType | Response<faqEditType>> => {
        const resp = await Promise.resolve(baseQueryReturnValue);
        if (arg.wantDataOnly && resp.data) {
          return resp.data;
        } else {
          return resp;
        }
      },
    }),
    deleteFaqOfCategory: builder.mutation({
      query: ({ wantDataOnly, id }) => ({
        url: `${APIS_ENDPOINTS.faq}/${id}`,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      transformResponse: async (
        baseQueryReturnValue: Response<string> | Promise<Response<string>>,
        meta,
        arg,
      ): Promise<string | Response<string>> => {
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
  useGetAllFaqMutation,
  useCreateCategoryOfFaqMutation,
  useGetAllCategoriesOfFaqMutation,
  useEditCategoryOfFaqMutation,
  useDeleteCategoryOfFaqMutation,
  useCreateFaqOfCategoryMutation,
  useGetAllFaqsByCategoryIdMutation,
  useEditFaqOfCategoryMutation,
  useDeleteFaqOfCategoryMutation,
} = faqApi;
