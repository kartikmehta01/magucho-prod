import { APIS_ENDPOINTS, VENDOR_ENDPOINTS } from '../../../constants/endpoints';
import {
  LoginForm,
  NewPassword,
  ResetPasswordReq,
  SetPassword,
  Signup,
  SocialLogin,
} from '../types';

import { Response } from '@/types';
import { baseQuery } from '../../../store/apiServices';
import { createApi } from '@reduxjs/toolkit/query/react';

export const authApi = createApi({
  reducerPath: 'auth',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (body: LoginForm) => ({
        url: APIS_ENDPOINTS.login,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    signUp: builder.mutation<
      Response<[]>,
      { body: Signup; xRecaptchaToken: string }
    >({
      query: ({ body, xRecaptchaToken }) => ({
        url: APIS_ENDPOINTS.signup,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
          'x-recaptcha-token': `${xRecaptchaToken}`,
        },
      }),
    }),
    verifyEmail: builder.mutation({
      query: (body: { token: string }) => ({
        url: APIS_ENDPOINTS.verifyAccount,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    restPassword: builder.mutation({
      query: ({
        body,
        xRecaptchaToken,
      }: {
        body: ResetPasswordReq;
        xRecaptchaToken: string;
      }) => ({
        url: APIS_ENDPOINTS.resetPassword,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
          'x-recaptcha-token': `${xRecaptchaToken}`,
        },
      }),
    }),
    socialLogin: builder.mutation({
      query: (body: SocialLogin) => ({
        url: APIS_ENDPOINTS.socialLogin,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    addNewPassword: builder.mutation({
      query: (body: NewPassword) => ({
        url: APIS_ENDPOINTS.NewPassword,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    setNewPassword: builder.mutation({
      query: (body: SetPassword) => ({
        url: VENDOR_ENDPOINTS.SET_PASSWORD,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useSignUpMutation,
  useVerifyEmailMutation,
  useRestPasswordMutation,
  useSocialLoginMutation,
  useSetNewPasswordMutation,
  useAddNewPasswordMutation,
} = authApi;
