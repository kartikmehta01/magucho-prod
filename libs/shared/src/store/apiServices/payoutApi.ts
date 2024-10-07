import { Response } from '@/types';

import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import {
  BankListingItem,
  BankAccountBody,
  VerifyBankAccountBody,
} from '@/features/BankingDetails/types';

export const payoutAPI = createApi({
  reducerPath: 'Payout',
  baseQuery,
  endpoints: (builder) => ({
    getBankAccountList: builder.mutation<
      Response<BankListingItem[]>,
      {
        id: string;
      }
    >({
      query: ({ id }) => ({
        url: APIS_ENDPOINTS.bankAccount.bankAccountListing.replace('{id}', id),
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    addBankAccount: builder.mutation<Response<{}>, { body: BankAccountBody }>({
      query: ({ body }) => ({
        url: APIS_ENDPOINTS.bankAccount.addBankAccount,
        method: 'POST',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    verifyBankAccount: builder.mutation<
      Response<{
        verified: boolean;
        message: string;
        verificationId: string;
        accountHolderName: string;
      }>,
      VerifyBankAccountBody
    >({
      query: ({ accountNumber, ifscCode, accountHolderName }) => ({
        url: APIS_ENDPOINTS.bankAccount.verifyBankAccount,
        method: 'POST',
        body: { accountNumber, ifscCode, accountHolderName },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    editBankAccount: builder.mutation<
      Response<{}>,
      { id: string; body: BankAccountBody }
    >({
      query: ({ id, body }) => ({
        url: `${APIS_ENDPOINTS.bankAccount.addBankAccount}/${id}`,
        method: 'PATCH',
        body: body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteBankAccount: builder.mutation<Response<{}>, { id: string }>({
      query: ({ id }) => ({
        url: `${APIS_ENDPOINTS.bankAccount.addBankAccount}/${id}`,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useGetBankAccountListMutation,
  useAddBankAccountMutation,
  useVerifyBankAccountMutation,
  useEditBankAccountMutation,
  useDeleteBankAccountMutation,
} = payoutAPI;
