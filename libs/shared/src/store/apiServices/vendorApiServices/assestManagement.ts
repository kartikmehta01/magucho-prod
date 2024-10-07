'use client';
import { createGetRequest, transformResponse } from 'lib/helper/api.helper';
import {
  CreateAssetStep1ApiRequest,
  CreateAssetStep2ApiRequest,
  CreateAssetStep3ApiRequest,
  CreateAssetStep4ApiRequest,
  CreateProductStep1Request,
} from '@/features/vendor/types';

import { APIS_ENDPOINTS } from '@/constants';
import { baseQuery } from '../';
import { createApi } from '@reduxjs/toolkit/query/react';
import { OptionsProps } from '@/elements/Select';
export const DeleteKey = (body: any, key: string) => {
  delete body[key];
  return body;
};
export const assetManagementVendor = createApi({
  reducerPath: 'AssetManagement',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    createUpdateProductStepOne: builder.mutation({
      query: (body: CreateProductStep1Request) => ({
        url: body.url ?? APIS_ENDPOINTS.vendorApiEndpoints.createProductStep1,
        method: body.methodType ?? 'POST',
        body: (function () {
          DeleteKey(body, 'url');
          DeleteKey(body, 'methodType');
          return body;
        })(),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    createUpdateAssetStepOne: builder.mutation({
      query: (body: CreateAssetStep1ApiRequest) => ({
        url: body.url ?? '',
        method: body.methodType ?? '',
        body: (function () {
          DeleteKey(body, 'url');
          DeleteKey(body, 'methodType');
          return body;
        })(),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    createUpdateAssetStepTwo: builder.mutation({
      query: (body: CreateAssetStep2ApiRequest) => ({
        url: body.url ?? '',
        method: 'POST',
        body: DeleteKey(body, 'url'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    createUpdateAssetStepThree: builder.mutation({
      query: (body: CreateAssetStep3ApiRequest) => ({
        url: body.url ?? '',
        method: 'POST',
        body: DeleteKey(body, 'url'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    createUpdateAssetStepFour: builder.mutation({
      query: (body: CreateAssetStep4ApiRequest) => ({
        url: body.url ?? '',
        method: 'POST',
        body: DeleteKey(body, 'url'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getTaxSlabOptions: builder.query<OptionsProps[], { url: string }>({
      query: ({ url }) =>
        createGetRequest({
          endpoint: `${url}`,
        })({ url }),
      transformResponse: transformResponse,
    }),
  }),
});

export const {
  useCreateUpdateProductStepOneMutation,
  useCreateUpdateAssetStepOneMutation,
  useCreateUpdateAssetStepTwoMutation,
  useCreateUpdateAssetStepThreeMutation,
  useCreateUpdateAssetStepFourMutation,
  useGetTaxSlabOptionsQuery,
} = assetManagementVendor;
