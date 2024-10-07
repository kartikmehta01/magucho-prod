import { APIS_ENDPOINTS } from '@/constants';
import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '.';
import { UserAddressDto } from '@/components/UserAddresses';
import { createGetRequest, transformResponse } from 'lib/helper/api.helper';
import { USER_ADDRESS_QUERY } from 'constants/queryKey';

export const userAddressAPI = createApi({
  reducerPath: 'userAddressApi',
  refetchOnFocus: true,
  baseQuery,
  tagTypes: [USER_ADDRESS_QUERY],
  endpoints: (builder) => ({
    getUserAddresses: builder.query<UserAddressDto[], {}>({
      query: createGetRequest({
        endpoint: APIS_ENDPOINTS.userAddresses.CREATE,
      }),
      providesTags: [USER_ADDRESS_QUERY],
      transformResponse: transformResponse,
    }),
    createUserAddress: builder.mutation({
      query: (body: UserAddressDto) => ({
        url: `${APIS_ENDPOINTS.userAddresses.CREATE}`,
        method: 'POST',
        body: body,
      }),
      invalidatesTags: [USER_ADDRESS_QUERY],
    }),
    updateUserAddress: builder.mutation({
      query: ({ id, body }: { id: string; body: UserAddressDto }) => ({
        url: `${APIS_ENDPOINTS.userAddresses.CREATE}/${id}`,
        method: 'PATCH',
        body: body,
      }),
      invalidatesTags: [USER_ADDRESS_QUERY],
    }),
    deleteUserAddress: builder.mutation({
      query: (id: string) => ({
        url: `${APIS_ENDPOINTS.userAddresses.CREATE}/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [USER_ADDRESS_QUERY],
    }),
  }),
});

export const {
  useGetUserAddressesQuery,
  useCreateUserAddressMutation,
  useUpdateUserAddressMutation,
  useDeleteUserAddressMutation,
} = userAddressAPI;
