import { OtherUserDetails, PasswordUpdate, ProfileUpdate } from '@/types';

import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { baseQuery } from './';
import { createApi } from '@reduxjs/toolkit/query/react';

export const userApi = createApi({
  reducerPath: 'User',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    updateProfile: builder.mutation({
      query: (body: ProfileUpdate) => ({
        url: APIS_ENDPOINTS.currentUserProfile,
        method: 'PATCH',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    updatePassword: builder.mutation({
      query: (body: PasswordUpdate) => ({
        url: APIS_ENDPOINTS.updatePassword,
        method: 'PATCH',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    setPassword: builder.mutation({
      query: (body: { newPassword: string }) => ({
        url: APIS_ENDPOINTS.setPassword,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getProfileInfo: builder.mutation({
      query: (userName: string) => ({
        url: `${APIS_ENDPOINTS.profile}/${userName}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getUserDetailsInfo: builder.mutation({
      query: (id: string) => ({
        url: `${APIS_ENDPOINTS.userDetails.replace(':id', id)}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    setUserOtherDetails: builder.mutation({
      query: (userDetails: OtherUserDetails) => ({
        url: APIS_ENDPOINTS.currentUserProfile,
        method: 'PATCH',
        body: { userDetails: userDetails },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),

    getProfileAttributes: builder.mutation({
      query: (id: string) => ({
        url: APIS_ENDPOINTS.profileAttributes.replace(':id', id),
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useUpdateProfileMutation,
  useSetPasswordMutation,
  useUpdatePasswordMutation,
  useGetProfileInfoMutation,
  useGetUserDetailsInfoMutation,
  useGetProfileAttributesMutation,
  useSetUserOtherDetailsMutation,
} = userApi;
