import {
  DownloadReportBody,
  PaymentDetailsBody,
  PaymentStatusUpdateBody,
  PayoutInfoItem,
  TransactionViewItem,
} from '@/features/admin/types';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { DeleteKey } from '../vendorApiServices/assestManagement';
import { Response } from 'types/response';
import { baseQuery } from '..';
import { buildUrlWithFilters } from 'lib/helper/functional';
import { createApi } from '@reduxjs/toolkit/query/react';

export const transactionManagementApi = createApi({
  reducerPath: 'transactionManagementApi',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    getTransactionView: builder.mutation<Response<TransactionViewItem[]>, any>({
      query: ({
        page,
        limit,
        where,
        sort,
        startDate,
        endDate,
        companyId,
      }: {
        page?: number;
        limit?: number;
        where?: string;
        sort?: string;
        startDate?: string;
        endDate?: string;
        companyId?: string;
      }) => ({
        url: `${
          APIS_ENDPOINTS.adminApiEndpoints.TRANSACTIONS.PAYOUTS
            .GET_TRANSACTION_READY_FOR_SETTLEMENT
        }?${buildUrlWithFilters({
          page,
          limit,
          where,
          sort,
          startDate,
          endDate,
          companyId,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getAllTransactions: builder.mutation<Response<TransactionViewItem[]>, any>({
      query: ({
        page,
        limit,
        where,
        sort,
        startDate,
        endDate,
        companyId,
      }: {
        page?: number;
        limit?: number;
        where?: string;
        sort?: string;
        startDate?: string;
        endDate?: string;
        companyId?: string;
      }) => ({
        url: `${
          APIS_ENDPOINTS.adminApiEndpoints.TRANSACTIONS.PAYOUTS
            .GET_ALL_TRANSACTIONS
        }?${buildUrlWithFilters({
          page,
          limit,
          where,
          sort,
          startDate,
          endDate,
          companyId,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getPayouts: builder.mutation<Response<PayoutInfoItem[]>, any>({
      query: ({
        page,
        limit,
        where,
        sort,
      }: {
        page?: number;
        limit?: number;
        where?: string;
        sort?: string;
      }) => ({
        url: `${
          APIS_ENDPOINTS.adminApiEndpoints.TRANSACTIONS.PAYOUTS.HOME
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
    createPayout: builder.mutation({
      query: ({ body }: { body: PaymentDetailsBody }) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.TRANSACTIONS.PAYOUTS.HOME}`,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    updatePayout: builder.mutation({
      query: ({ body }: { body: PaymentStatusUpdateBody }) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.TRANSACTIONS.PAYOUTS.HOME}/${body.id}`,
        method: 'PATCH',
        body: DeleteKey(body, 'id'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getPayoutDetails: builder.mutation({
      query: ({ id }: { id: string }) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.TRANSACTIONS.PAYOUTS.HOME}/${id}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    downloadReport: builder.mutation({
      query: (body: DownloadReportBody) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.TRANSACTIONS.PAYOUTS.DOWNLOAD_REPORT}`,
        method: 'POST',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
        responseHandler: async (response) => {
          const blob = await response.blob();
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;

          if (response.headers.get('Content-Type')?.includes('text/csv')) {
            // Set the download attribute with a default filename
            const contentDisposition = response.headers.get(
              'content-disposition',
            );
            let filename = 'reports.csv';
            if (
              contentDisposition &&
              contentDisposition.indexOf('attachment') !== -1
            ) {
              const matches = /filename="(.+?)"/.exec(contentDisposition);
              if (matches != null && matches[1]) filename = matches[1];
            }
            a.download = filename;

            // Append the link to the body
            document.body.appendChild(a);

            // Programmatically click the link to trigger the download
            a.click();

            // Remove the link from the document
            document.body.removeChild(a);
            return response;
          } else {
            return response.json();
          }
        },
      }),
    }),
  }),
});

export const {
  useGetPayoutsMutation,
  useGetTransactionViewMutation,
  useCreatePayoutMutation,
  useUpdatePayoutMutation,
  useGetPayoutDetailsMutation,
  useGetAllTransactionsMutation,
  useDownloadReportMutation,
} = transactionManagementApi;
