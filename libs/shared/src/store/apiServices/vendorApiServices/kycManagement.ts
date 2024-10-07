import { APIS_ENDPOINTS } from '@/constants';
import { baseQuery } from '..';
import { createApi } from '@reduxjs/toolkit/query/react';
import { VerifyVendorKycType } from '@/features/vendor/types';
import { createGetRequest, transformResponse } from 'lib/helper/api.helper';
import { DOCUMENTS_VERIFIED_LIST } from 'constants/queryKey';

export const kycManagementApi = createApi({
  reducerPath: 'kycManagementApi',
  refetchOnFocus: true,
  tagTypes: [DOCUMENTS_VERIFIED_LIST],
  baseQuery,
  endpoints: (builder) => ({
    validatePan: builder.mutation({
      query: ({
        kycStep,
        idNumber,
        kycType,
        url,
      }: {
        kycStep: string;
        idNumber: string;
        kycType: string;
        url: string;
      }) => ({
        url: url,
        method: 'POST',
        body: { kycStep, idNumber, kycType },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    validateAadhaar: builder.mutation({
      query: ({
        kycStep,
        otp,
        clientId,
        kycType,
        url,
      }: {
        kycStep: string;
        otp?: string;
        kycType: string;
        clientId?: string;
        url: string;
      }) => ({
        url: url,
        method: 'POST',
        body: { kycStep, otp, clientId, kycType },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getAadhaarOtp: builder.mutation({
      query: ({
        kycType,
        kycStep,
        idNumber,
        url,
      }: {
        kycStep: string;
        kycType: string;
        idNumber?: string;
        url: string;
      }) => ({
        url: url,
        method: 'POST',
        body: { kycStep, kycType, idNumber },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getGstOtp: builder.mutation({
      query: ({
        kycType,
        kycStep,
        url,
        clientId,
      }: {
        kycStep: string;
        kycType: string;
        clientId?: string;
        url: string;
      }) => ({
        url: url,
        method: 'POST',
        body: { kycStep, kycType, clientId },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    initGst: builder.mutation({
      query: ({
        kycType,
        kycStep,
        idNumber,
        url,
      }: {
        kycStep: string;
        kycType: string;
        idNumber?: string;
        url: string;
      }) => ({
        url: url,
        method: 'POST',
        body: { kycStep, kycType, idNumber },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    validateGst: builder.mutation({
      query: ({
        kycType,
        kycStep,
        idNumber,
        url,
      }: {
        kycStep: string;
        idNumber?: string;
        kycType: string;
        url: string;
      }) => ({
        url: url,
        method: 'POST',
        body: { kycStep, kycType, idNumber },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    validateCin: builder.mutation({
      query: ({
        kycType,
        kycStep,
        idNumber,
        url,
      }: {
        kycStep: string;
        kycType: string;
        idNumber?: string;
        url: string;
      }) => ({
        url: url,
        method: 'POST',
        body: { kycStep, kycType, idNumber },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    validatePhoneNumber: builder.mutation({
      query: ({
        kycType,
        kycStep,
        url,
        otp,
        idNumber,
      }: {
        kycStep: string;
        kycType: string;
        idNumber?: string | number;
        otp?: string;
        url: string;
      }) => ({
        url: url,
        method: 'POST',
        body: { kycStep, kycType, otp, idNumber },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getDocuments: builder.query<any, { url: string; companyId?: string }>({
      query: (props) =>
        createGetRequest({
          endpoint: props.companyId
            ? `${props.url}?companyId=${props.companyId}`
            : props.url,
        })(props),
      transformResponse: transformResponse,
      providesTags: [DOCUMENTS_VERIFIED_LIST],
    }),
    getKycData: builder.mutation({
      query: ({ url, id }: { url: string; id: string }) => ({
        url: url.replace(':id', id),
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    verifyKyc: builder.mutation({
      query: ({ id, body }: { id: string; body: VerifyVendorKycType }) => ({
        url: APIS_ENDPOINTS.kyc.KYC_DATA.replace(':id', id),
        method: 'POST',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    UpdateKycItemCount: builder.mutation({
      query: ({ id, url }: { id: string; url: string }) => ({
        url: url?.replace(':id', id),
        method: 'POST',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useValidatePanMutation,
  useGetAadhaarOtpMutation,
  useValidateAadhaarMutation,
  useValidateGstMutation,
  useGetGstOtpMutation,
  useInitGstMutation,
  useValidateCinMutation,
  useGetDocumentsQuery,
  useValidatePhoneNumberMutation,
  useGetKycDataMutation,
  useVerifyKycMutation,
  useUpdateKycItemCountMutation,
} = kycManagementApi;
