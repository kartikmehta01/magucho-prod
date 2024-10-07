import {
  ConciergeItem,
  ConciergeRequest,
  IupdateConciergesStatus,
} from '@/features/admin/types';

import { APIS_ENDPOINTS } from '@/constants';
import { DeleteKey } from '../vendorApiServices/assestManagement';
import { Response } from 'types/response';
import { baseQuery } from '..';
import { buildUrlWithFilters } from 'lib/helper/functional';
import { createApi } from '@reduxjs/toolkit/query/react';

export const ConciergeManagementApi = createApi({
  reducerPath: 'ConciergeManagementApi',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    getConciergeList: builder.mutation<Response<ConciergeItem[]>, any>({
      query: ({ page, limit, where, sort }) => ({
        url: `${
          APIS_ENDPOINTS.adminApiEndpoints.CONCIERGE.HOME
        }?${buildUrlWithFilters({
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
    updateConciergesStatus: builder.mutation({
      query: (body: IupdateConciergesStatus) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.CONCIERGE.HOME}/${body.id}`,
        method: 'PATCH',
        body: DeleteKey(body, 'id'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getConciergesDetails: builder.mutation({
      query: (id: string) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.CONCIERGE.HOME}/${id}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    createConciergesRequest: builder.mutation({
      query: ({
        body,
        xRecaptchaToken,
      }: {
        body: ConciergeRequest;
        xRecaptchaToken?: string;
      }) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.CONCIERGE.HOME}`,
        method: 'POST',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
          'x-recaptcha-token': `${xRecaptchaToken}`,
        },
      }),
    }),
  }),
});

export const {
  useUpdateConciergesStatusMutation,
  useGetConciergeListMutation,
  useCreateConciergesRequestMutation,
  useGetConciergesDetailsMutation,
} = ConciergeManagementApi;
