import {
  CommissionPricing,
  PriceOptionDto,
  PriceOptionResp,
  Response,
} from '@/types';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';

export const priceOptionApi = createApi({
  reducerPath: 'Price',
  baseQuery,
  endpoints: (builder) => ({
    getPriceOptions: builder.mutation<
      Response<PriceOptionResp[]>,
      { url: string }
    >({
      query: (body) => ({
        url: body.url ?? '',
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    createPriceOptions: builder.mutation<
      Response<PriceOptionResp>,
      {
        body: PriceOptionDto;
        url: string;
      }
    >({
      query: ({ url, body }) => ({
        url: url ?? '',
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    editPriceOptions: builder.mutation<
      Response<PriceOptionDto>,
      {
        body: PriceOptionDto;
        url: string;
      }
    >({
      query: ({ url, body }) => ({
        url: url ?? '',
        method: 'PATCH',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    editBasePrice: builder.mutation<
      Response<any>,
      {
        basePrice: number;
        url: string;
      }
    >({
      query: ({ url, basePrice }) => ({
        url: url ?? '',
        method: 'PATCH',
        body: { basePrice },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    updateCommission: builder.mutation<
      Response<CommissionPricing>,
      {
        body: CommissionPricing;
        url: string;
        id: string;
      }
    >({
      query: ({ url, body, id }) => ({
        url: url.replace(':id', id) ?? '',
        method: 'PATCH',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getCommission: builder.mutation({
      query: ({ url, id }: { url: string; id: string }) => ({
        url: url.replace(':id', id) ?? '',
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deletePriceOptions: builder.mutation<
      Response<PriceOptionDto>,
      {
        url: string;
      }
    >({
      query: ({ url }) => ({
        url: url ?? '',
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useGetPriceOptionsMutation,
  useCreatePriceOptionsMutation,
  useEditPriceOptionsMutation,
  useEditBasePriceMutation,
  useDeletePriceOptionsMutation,
  useUpdateCommissionMutation,
  useGetCommissionMutation,
} = priceOptionApi;
