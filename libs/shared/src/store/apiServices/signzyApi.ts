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

// Use our local API route
const baseUrl = '/api/signzy';

export const signzyApi = createApi({
  reducerPath: 'signzyApi',
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    createDigilockerUrl: builder.mutation<SignzyResponse, SignzyRequest>({
      query: (body) => {
        // Format the request body exactly as shown in the documentation
        const formattedBody = {
          signup: body.signup,
          redirectUrl: body.redirectUrl,
          redirectTime: body.redirectTime?.toString() || "1",
          callbackUrl: body.callbackUrl,
          successRedirectUrl: body.successRedirectUrl,
          successRedirectTime: body.successRedirectTime?.toString() || "5",
          failureRedirectUrl: body.failureRedirectUrl,
          failureRedirectTime: body.failureRedirectTime?.toString() || "5",
          logoVisible: body.logoVisible || "true",
          logo: body.logo || "",
          supportEmailVisible: body.supportEmailVisible || "true",
          supportEmail: body.supportEmail || "support@signzy.com",
          docType: body.docType || ["PANCR", "ADHAR"],
          purpose: body.purpose || "kyc",
          getScope: body.getScope ?? true,
          consentValidTill: body.consentValidTill || Math.floor(Date.now() / 1000) + 3600,
          showLoaderState: body.showLoaderState ?? true,
          internalId: body.internalId || "",
          companyName: body.companyName || "Signzy",
          favIcon: body.favIcon || "",
        };

        // Log the request details
        console.log('Making request to local API:', {
          url: 'digilocker/createUrl',
          method: 'POST',
          body: formattedBody,
        });

        return {
          url: 'digilocker/createUrl',
          method: 'POST',
          body: formattedBody,
        };
      },
    }),
  }),
});

export const { useCreateDigilockerUrlMutation } = signzyApi; 