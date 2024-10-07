import { APIS_ENDPOINTS } from '@/constants';
import { baseQuery } from '..';
import { createApi } from '@reduxjs/toolkit/query/react';
import { ContactDetailsItem } from '@/components/ContactDetails';

export const companyContactsApi = createApi({
  reducerPath: 'companyContactsApi',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    getCompanyContactList: builder.mutation({
      query: (companyid: string) => ({
        url: `${APIS_ENDPOINTS.vendorApiEndpoints.companyContacts.ALL_CONTACTS.replace(
          ':id',
          companyid,
        )}`,
        method: 'GET',
      }),
    }),
    createCompanyContact: builder.mutation({
      query: (body: ContactDetailsItem) => ({
        url: `${APIS_ENDPOINTS.vendorApiEndpoints.companyContacts.CREATE}`,
        method: 'POST',
        body: body,
      }),
    }),
    updateCompanyContact: builder.mutation({
      query: ({ id, body }: { id: string; body: ContactDetailsItem }) => ({
        url: `${APIS_ENDPOINTS.vendorApiEndpoints.companyContacts.CREATE}/${id}`,
        method: 'PATCH',
        body: body,
      }),
    }),
    deleteCompanyContact: builder.mutation({
      query: (id: string) => ({
        url: `${APIS_ENDPOINTS.vendorApiEndpoints.companyContacts.HOME.replace(
          ':id',
          id,
        )}`,
        method: 'DELETE',
      }),
    }),
  }),
});

export const {
  useCreateCompanyContactMutation,
  useDeleteCompanyContactMutation,
  useGetCompanyContactListMutation,
  useUpdateCompanyContactMutation,
} = companyContactsApi;
