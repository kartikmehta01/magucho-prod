import { Response } from '@/types';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import { SlotOptionDto, SlotOptionResp } from '@/features/AssetDetails/types';

export const slotOptionApi = createApi({
  reducerPath: 'Slot',
  baseQuery,
  endpoints: (builder) => ({
    getSlotOptions: builder.mutation<
      Response<SlotOptionResp[]>,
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
    createSlotOptions: builder.mutation<
      Response<SlotOptionResp>,
      {
        body: SlotOptionDto;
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
    editSlotOptions: builder.mutation<
      Response<SlotOptionDto>,
      {
        body: SlotOptionDto;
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
    deleteSlotOptions: builder.mutation<
      Response<SlotOptionDto>,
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
  useGetSlotOptionsMutation,
  useCreateSlotOptionsMutation,
  useEditSlotOptionsMutation,
  useDeleteSlotOptionsMutation,
} = slotOptionApi;
