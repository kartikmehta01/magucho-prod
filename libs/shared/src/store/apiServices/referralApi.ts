import {
  AssestTypes,
  MakeAssetReferral,
  ReferralAssetResp,
  ReferralCreate,
  ReferralFilters,
  ReferralRequestStatus,
  ReferralResp,
  Response,
} from '@/types';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import { APIS_ENDPOINTS } from 'constants/endpoints';
import { createReferralUrl } from 'lib/helper/functional';
import { ReferralHistoryItem } from '@/features/referral/types';

export const referralAPI = createApi({
  reducerPath: 'Referral',
  baseQuery,
  endpoints: (builder) => ({
    getReferrals: builder.mutation<Response<ReferralResp[]>, ReferralFilters>({
      query: ({ requestStatus, source, page, limit, where, sort }) => ({
        url: `${APIS_ENDPOINTS.referral}/${createReferralUrl({
          page,
          limit,
          requestStatus,
          source,
          where,
          sort,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    raiseReferralRequest: builder.mutation({
      query: ({ url, body }: { url: string; body: ReferralCreate }) => ({
        url: url,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    changeRequestStatus: builder.mutation({
      query: ({
        requestStatus,
        assetType,
        id,
      }: {
        requestStatus: ReferralRequestStatus;
        assetType: AssestTypes;
        id: string;
      }) => ({
        url: APIS_ENDPOINTS.referralStatus.replace('{id}', id),
        method: 'PATCH',
        body: { requestStatus, assetType },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    makeReferralAsset: builder.mutation<
      Response<ReferralAssetResp>,
      MakeAssetReferral
    >({
      query: ({ url, isRequestOnly, whitelistedEmails, isPublic, all }) => ({
        url: url,
        method: 'PATCH',
        body: { isRequestOnly, whitelistedEmails, isPublic, all },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getReferralAssetCode: builder.mutation<
      Response<ReferralAssetResp>,
      { url: string }
    >({
      query: ({ url }: { url: string }) => ({
        url: url,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getReferralHistory: builder.mutation<
      Response<ReferralHistoryItem[]>,
      { url: string }
    >({
      query: ({ url }: { url: string }) => ({
        url: url,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteReferral: builder.mutation({
      query: ({ id, assetType }: { id: string; assetType: AssestTypes }) => ({
        url: `${APIS_ENDPOINTS.referral}/${id}`,
        method: 'DELETE',
        body: { assetType },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useGetReferralsMutation,
  useRaiseReferralRequestMutation,
  useChangeRequestStatusMutation,
  useMakeReferralAssetMutation,
  useGetReferralAssetCodeMutation,
  useDeleteReferralMutation,
  useGetReferralHistoryMutation,
} = referralAPI;
