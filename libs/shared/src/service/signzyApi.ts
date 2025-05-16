import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

interface SignzyResponse {
  result: {
    url: string;
    requestId: string;
  };
}

interface SignzyRequest {
  signup: boolean;
  redirectUrl: string;
  redirectTime: string;
  callbackUrl: string;
  successRedirectUrl: string;
  successRedirectTime: string;
  failureRedirectUrl: string;
  failureRedirectTime: string;
  logoVisible: string;
  logo: string;
  supportEmailVisible: string;
  supportEmail: string;
  docType: string[];
  purpose: string;
  getScope: boolean;
  consentValidTill: number;
  showLoaderState: boolean;
  internalId: string;
  companyName: string;
  favIcon: string;
}

export const signzyApi = createApi({
  reducerPath: 'signzyApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api-preproduction.signzy.app/api/v3',
    prepareHeaders: (headers) => {
      headers.set('Authorization', 't95Fl06ewWteZVSGMaK8cNhWYFynTRFp');
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    createDigilockerUrl: builder.mutation<SignzyResponse, SignzyRequest>({
      query: (body) => ({
        url: '/digilocker/createUrl',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useCreateDigilockerUrlMutation } = signzyApi; 