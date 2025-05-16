import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

interface KycResponse {
  result: {
    url: string;
    requestId: string;
  };
}

interface EAadharResponse {
  result: {
    name: string;
    uid: string;
    dob: string;
    gender: string;
    x509Data: {
      subjectName: string;
      certificate: string;
      details: any;
      validAadhaarDSC: string;
    };
    address: string;
    photo: string;
    splitAddress: {
      district: string[];
      state: string[][];
      city: string[];
      pincode: string;
      country: string[];
      addressLine: string;
      landMark: string;
    };
    signatureData: any;
  };
}

export const kycApi = createApi({
  reducerPath: 'kycApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.signzy.app/api/v3',
    prepareHeaders: (headers) => {
      headers.set('Authorization', process.env.NEXT_PUBLIC_SIGNZY_ACCESS_TOKEN || '');
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    createDigiLockerUrl: builder.mutation<KycResponse, void>({
      query: () => {
        const currentTime = Math.floor(Date.now() / 1000);
        return {
          url: '/digilocker/createUrl',
          method: 'POST',
          body: {
            signup: true,
            redirectUrl: "https://www.signzy.com/",
            redirectTime: "1",
            callbackUrl: "https://www.signzy.com/",
            successRedirectUrl: "https://www.signzy.com/",
            successRedirectTime: "5",
            failureRedirectUrl: "https://www.signzy.com/",
            failureRedirectTime: "5",
            logoVisible: "true",
            logo: "",
            supportEmailVisible: "true",
            supportEmail: "support@signzy.com",
            docType: [
              "PANCR",
              "ADHAR"
            ],
            purpose: "kyc",
            getScope: true,
            consentValidTill: currentTime + 300, // current time + 5 minutes
            showLoaderState: true,
            internalId: currentTime.toString(),
            companyName: "Signzy",
            favIcon: ""
          },
        };
      },
    }),
    getEAadharDetails: builder.mutation<EAadharResponse, string>({
      query: (requestId) => ({
        url: '/digilocker/geteaadhaar',
        method: 'POST',
        body: {
          task: "getEadhaar",
          essentials: {
            requestId,
            extraDigitalCertificateParams: "true"
          }
        },
      }),
    }),
  }),
});

export const { useCreateDigiLockerUrlMutation, useGetEAadharDetailsMutation } = kycApi; 