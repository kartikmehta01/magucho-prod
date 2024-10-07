import { Response } from '@/types';

import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import {
  CheckAvailaibilityBody,
  CheckAvailaibilityResp,
  DateSchedule,
  DayScheduleReq,
  DaySlotScheduleResp,
  ScheduleReq,
  ScheduleResponse,
  ScheduleType,
  ScheduledSlotResp,
  SlotScheduleDateEditReq,
  SlotScheduleDateReq,
  SlotScheduleReq,
  SlotScheduleReqBody,
  SlotScheduleResp,
} from '@/features/AssetDetails/types';
import { createGetRequest, transformResponse } from 'lib/helper/api.helper';
import { ASSET_SCHEDULE } from 'constants/queryKey';

export const assetScheduleAPI = createApi({
  reducerPath: 'Schedule',
  baseQuery,
  tagTypes: [ASSET_SCHEDULE],
  endpoints: (builder) => ({
    getAssetSchedule: builder.mutation<
      Response<ScheduleResponse>,
      { url: string }
    >({
      query: ({ url }) => ({
        url: url,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteAssetFutureSchedule: builder.mutation<Response<any>, { url: string }>(
      {
        query: ({ url }) => ({
          url: url,
          method: 'DELETE',
          headers: {
            'Content-type': 'application/json; charset=UTF-8',
          },
        }),
        invalidatesTags: [ASSET_SCHEDULE],
      },
    ),
    addAssetSchedule: builder.mutation<Response<ScheduleType>, ScheduleReq>({
      query: ({ url, body }) => ({
        url: url,
        method: 'PATCH',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    addScheduleToDate: builder.mutation<Response<DateSchedule>, DayScheduleReq>(
      {
        query: ({ url, body }) => ({
          url: url,
          method: 'POST',
          body,
          headers: {
            'Content-type': 'application/json; charset=UTF-8',
          },
        }),
      },
    ),
    editScheduleToDate: builder.mutation<
      Response<DateSchedule>,
      DayScheduleReq
    >({
      query: ({ url, body }) => ({
        url: url,
        method: 'PATCH',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getScheduleToDate: builder.mutation<
      Response<DateSchedule>,
      { url: string }
    >({
      query: ({ url }) => ({
        url: url,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getSlotScheduleType: builder.query<SlotScheduleResp, { url: string }>({
      query: ({ url }) =>
        createGetRequest({
          endpoint: url,
        })({ url }),
      transformResponse: transformResponse,
      providesTags: [ASSET_SCHEDULE],
    }),
    addSlotScheduleType: builder.mutation<Response<string>, SlotScheduleReq>({
      query: ({ url, body }) => ({
        url: url,
        method: 'PATCH',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    addSlotSchedule: builder.mutation<
      Response<any>,
      { url: string; body: SlotScheduleDateReq }
    >({
      query: ({ url, body }) => ({
        url: url,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      invalidatesTags: [ASSET_SCHEDULE],
    }),
    getDaySlotOption: builder.mutation<
      Response<DaySlotScheduleResp>,
      { url: string }
    >({
      query: ({ url }) => ({
        url: url,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    editDaySlotSchedule: builder.mutation<
      Response<any>,
      { url: string; body: SlotScheduleDateEditReq }
    >({
      query: ({ url, body }) => ({
        url: url,
        method: 'PATCH',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      invalidatesTags: [ASSET_SCHEDULE],
    }),
    getDaySlotOptionDetail: builder.mutation<
      Response<ScheduledSlotResp>,
      { url: string }
    >({
      query: ({ url }) => ({
        url: url,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    editDaySlotOption: builder.mutation<
      Response<any>,
      { url: string; body: SlotScheduleReqBody }
    >({
      query: ({ url, body }) => ({
        url: url,
        method: 'PATCH',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteScheduleOfSlots: builder.mutation<Response<any>, { url: string }>({
      query: ({ url }) => ({
        url: url,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      invalidatesTags: [ASSET_SCHEDULE],
    }),
    checkAssetAvailability: builder.mutation<
      Response<CheckAvailaibilityResp>,
      { body: CheckAvailaibilityBody }
    >({
      query: ({ body }) => ({
        url: APIS_ENDPOINTS.checkAvailability,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useGetAssetScheduleMutation,
  useAddAssetScheduleMutation,
  useAddScheduleToDateMutation,
  useEditScheduleToDateMutation,
  useGetScheduleToDateMutation,
  useGetSlotScheduleTypeQuery,
  useAddSlotScheduleTypeMutation,
  useAddSlotScheduleMutation,
  useGetDaySlotOptionMutation,
  useEditDaySlotScheduleMutation,
  useGetDaySlotOptionDetailMutation,
  useEditDaySlotOptionMutation,
  useDeleteScheduleOfSlotsMutation,
  useCheckAssetAvailabilityMutation,
  useDeleteAssetFutureScheduleMutation,
} = assetScheduleAPI;
