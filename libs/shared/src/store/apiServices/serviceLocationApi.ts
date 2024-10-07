import {
  Response,
  LocationWithAddress,
  ServiceLocationDto,
  ServiceLocationResp,
} from '@/types';
import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { baseQuery } from './';
import { createApi } from '@reduxjs/toolkit/query/react';
import { buildUrlWithFilters } from 'lib/helper/functional';

export const serviceLocationApi = createApi({
  reducerPath: 'ServiceLocation',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    getServiceLocation: builder.mutation<Response<LocationWithAddress[]>, any>({
      query: () => ({
        url: APIS_ENDPOINTS.serviceLocation,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getLocationsFromAdmin: builder.mutation<
      Response<ServiceLocationResp[]>,
      any
    >({
      query: ({ page, limit, where, sort }) => ({
        url: `${APIS_ENDPOINTS.admin.serviceLocations}?${buildUrlWithFilters({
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
    getServiceLocationDetail: builder.mutation<
      Response<ServiceLocationResp>,
      { slug: string }
    >({
      query: ({ slug }) => ({
        url: `${APIS_ENDPOINTS.admin.serviceLocations}/${slug}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteServiceLocation: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `${APIS_ENDPOINTS.admin.serviceLocations}/${id}`,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    editServiceLocation: builder.mutation<
      Response<ServiceLocationResp>,
      { id: string; body: ServiceLocationDto }
    >({
      query: ({ id, body }) => ({
        url: `${APIS_ENDPOINTS.admin.serviceLocations}/${id}`,
        method: 'PATCH',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    createServiceLocation: builder.mutation<
      Response<ServiceLocationResp>,
      { body: ServiceLocationDto }
    >({
      query: ({ body }) => ({
        url: `${APIS_ENDPOINTS.admin.serviceLocations}`,
        method: 'POST',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useGetServiceLocationMutation,
  useGetLocationsFromAdminMutation,
  useGetServiceLocationDetailMutation,
  useDeleteServiceLocationMutation,
  useEditServiceLocationMutation,
  useCreateServiceLocationMutation,
} = serviceLocationApi;
