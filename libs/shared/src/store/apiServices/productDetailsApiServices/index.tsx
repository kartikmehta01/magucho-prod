import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../';
import { APIS_ENDPOINTS } from '@/constants';
import { Availability } from '@/features/AssetDetails/types';

interface SchduleType {
  days: Availability[];
}
export const productDetailsApi = createApi({
  reducerPath: 'productDetailsApi',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    getProductDates: builder.mutation({
      query: ({ slug }: { slug: string }) => ({
        url: `${APIS_ENDPOINTS.productApiEndpoints.SCHEDULE.replace(
          ':id',
          slug,
        )}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    scheduleProductDates: builder.mutation({
      query: ({ id, days }: { id: string; days: SchduleType }) => ({
        url: `${APIS_ENDPOINTS.productApiEndpoints.SCHEDULE.replace(
          ':id',
          id,
        )}`,
        method: 'POST',
        body: days,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});
export const { useGetProductDatesMutation, useScheduleProductDatesMutation } =
  productDetailsApi;
