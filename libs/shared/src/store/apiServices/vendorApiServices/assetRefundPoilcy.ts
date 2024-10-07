import { baseQuery } from '../';
import { createApi } from '@reduxjs/toolkit/query/react';
import { DeleteKey } from './assestManagement';
import { RefundPolicyResp } from '@/features/Booking/types';
import { createGetRequest, transformResponse } from 'lib/helper/api.helper';
import { REFUND_POLICY } from 'constants/queryKey';
import { IRefundPoliciesRequestBody } from '@/features/vendor/types';

export const refundPolicyApi = createApi({
  reducerPath: 'refundPolicyApi',
  refetchOnFocus: true,
  baseQuery,
  tagTypes: [REFUND_POLICY],
  endpoints: (builder) => ({
    getRefundPolicies: builder.query<RefundPolicyResp, { url: string }>({
      query: (props) =>
        createGetRequest({
          endpoint: props.url,
        })(props),
      transformResponse: transformResponse,
      providesTags: [REFUND_POLICY],
    }),
    createRefundPolicy: builder.mutation({
      query: (body: {
        url: string;
        days: number;
        hours: number;
        value: number;
      }) => ({
        url: body.url ?? '',
        method: 'POST',
        body: DeleteKey(body, 'url'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    updateRefundPolicy: builder.mutation({
      query: (body: IRefundPoliciesRequestBody) => ({
        url: body.url,
        method: 'PATCH',
        body: DeleteKey(body, 'url'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteRefundPolicy: builder.mutation({
      query: (url: string) => ({
        url: url,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    updateRefundRemarks: builder.mutation({
      query: (body: { url: string; refundRemarks: string }) => ({
        url: body.url,
        method: 'PATCH',
        body: DeleteKey(body, 'url'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useGetRefundPoliciesQuery,
  useDeleteRefundPolicyMutation,
  useCreateRefundPolicyMutation,
  useUpdateRefundPolicyMutation,
  useUpdateRefundRemarksMutation,
} = refundPolicyApi;
