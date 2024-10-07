import { APIS_ENDPOINTS } from '@/constants';
import { baseQuery } from '..';
import { createApi } from '@reduxjs/toolkit/query/react';
import { AssetDetails } from '@/types';
import { createGetRequest, transformResponse } from 'lib/helper/api.helper';
import { UpdateStatusBody } from '@/features/experience/types';

export const assetActionsManagemntApi = createApi({
  reducerPath: 'assetActionsManagemntApi',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    updateTrainingStatus: builder.mutation({
      query: ({
        id,
        status,
      }: {
        id: string | undefined;
        status: string | undefined;
      }) => ({
        url: `${APIS_ENDPOINTS.trainingApiEndpoints.HOME}/${id}`,
        method: 'PATCH',
        body: { status: status },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    updateProductStatus: builder.mutation({
      query: ({
        id,
        status,
      }: {
        id: string | undefined;
        status: string | undefined;
      }) => ({
        url: `${APIS_ENDPOINTS.productApiEndpoints.HOME}/${id}`,
        method: 'PATCH',
        body: { status: status },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    updateExperienceStatus: builder.mutation({
      query: ({
        id,
        status,
      }: {
        id: string | undefined;
        status: string | undefined;
      }) => ({
        url: `${APIS_ENDPOINTS.experienceApiEndpoints.HOME}/${id}`,
        method: 'PATCH',
        body: { status: status },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteTraining: builder.mutation({
      query: (id: string | undefined) => ({
        url: `${APIS_ENDPOINTS.trainingApiEndpoints.HOME}/${id}`,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteProduct: builder.mutation({
      query: (id: string | undefined) => ({
        url: `${APIS_ENDPOINTS.productApiEndpoints.HOME}/${id}`,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteExperience: builder.mutation({
      query: (id: string | undefined) => ({
        url: `${APIS_ENDPOINTS.experienceApiEndpoints.HOME}/${id}`,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    updateAssetStatus: builder.mutation({
      query: ({
        url,
        id,
        body,
      }: {
        url?: string;
        id?: string;
        body?: UpdateStatusBody;
      }) => ({
        url: id ? `${url}/${id}/status` : `${url}/${body?.status}`,
        method: 'PATCH',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getAssetDetails: builder.query<AssetDetails, { url: string; slug: string }>(
      {
        query: (props) =>
          createGetRequest({
            endpoint: `${props.url}/${props.slug}`,
          })(props),
        transformResponse: transformResponse,
      },
    ),
  }),
});

export const {
  useUpdateTrainingStatusMutation,
  useDeleteProductMutation,
  useDeleteTrainingMutation,
  useUpdateProductStatusMutation,
  useDeleteExperienceMutation,
  useUpdateExperienceStatusMutation,
  useUpdateAssetStatusMutation,
  useGetAssetDetailsQuery,
} = assetActionsManagemntApi;
