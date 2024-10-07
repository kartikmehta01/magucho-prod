import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import { APIS_ENDPOINTS } from '@/constants';
import { BasicRequestParmsWithId } from 'types/request';
import { CertificateItem } from '@/features/Booking/types';
import { createGetRequest, transformResponse } from 'lib/helper/api.helper';
import { GET_ALL_CERTIFICATES } from 'constants/queryKey';

export const CertificateApi = createApi({
  reducerPath: 'CertificateApi',
  baseQuery,
  tagTypes: [GET_ALL_CERTIFICATES],
  endpoints: (builder) => ({
    getCertificateByQuery: builder.mutation({
      query: ({ type, assetSlug }: { type: string; assetSlug: string }) => ({
        url: APIS_ENDPOINTS.certificate.QUERY.replace(':type', type).replace(
          ':assetSlug',
          assetSlug,
        ),
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getCertificateById: builder.mutation({
      query: (id: string) => ({
        url: APIS_ENDPOINTS.certificate.HOME.replace(':id', id),
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getCertificateByAsset: builder.mutation({
      query: ({ type, assetId }: { type: string; assetId: string }) => ({
        url: APIS_ENDPOINTS.certificate.GET_CERTIFICATES.replace(
          ':type',
          type,
        ).replace(':assetId', assetId),
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getCertificateByLogos: builder.mutation({
      query: ({ type, assetId }: { type: string; assetId: string }) => ({
        url: APIS_ENDPOINTS.certificate.GET_LOGOS.replace(
          ':type',
          type,
        ).replace(':assetId', assetId),
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    addLogosCertificate: builder.mutation({
      query: (body) => ({
        url: APIS_ENDPOINTS.certificate.ADD_LOGOS,
        method: 'POST',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    createCertificate: builder.mutation({
      query: (body) => ({
        url: APIS_ENDPOINTS.certificate.CREATE,
        method: 'POST',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      invalidatesTags: [GET_ALL_CERTIFICATES],
    }),
    getAllCertificates: builder.query<
      CertificateItem[],
      BasicRequestParmsWithId
    >({
      query: (props) =>
        createGetRequest({
          endpoint: `${APIS_ENDPOINTS.certificate.GET_ALL_CERTIFICATES}`,
        })(props, { isReplaceableId: true }),
      transformResponse: transformResponse,
      providesTags: [GET_ALL_CERTIFICATES],
    }),
    removeLogosCertificate: builder.mutation({
      query: ({
        type,
        certificateOptionId,
      }: {
        type: string;
        certificateOptionId: string;
      }) => ({
        url: APIS_ENDPOINTS.certificate.DELETE_LOGOS.replace(
          ':type',
          type,
        ).replace(':certificateOptionId', certificateOptionId),
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useGetCertificateByQueryMutation,
  useAddLogosCertificateMutation,
  useGetCertificateByLogosMutation,
  useRemoveLogosCertificateMutation,
  useGetCertificateByAssetMutation,
  useGetCertificateByIdMutation,
  useCreateCertificateMutation,
  useGetAllCertificatesQuery,
} = CertificateApi;
