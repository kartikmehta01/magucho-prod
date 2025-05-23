import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import { APIS_ENDPOINTS } from 'constants/endpoints';

interface DigiLockerResponse {
  data: {
    data: {
      url: string;
      requestId: string;
      consentValidTill: number;
    };
    statusCode: number;
  };
  statusCode: number;
}

interface EAadhaarRequest {
  requestId: string;
  consent: boolean;
  timestamp: string;
}

interface EAadhaarResponse {
  message: string;
  requestId: string;
  timestamp: string;
  status: string;
  data: {
    name: string;
    uid: string;
    dob: string;
    gender: string;
    address: string;
    photo?: string;
  };
}

export const digiLockerApi = createApi({
  reducerPath: 'digiLockerApi',
  baseQuery,
  endpoints: (builder) => ({
    createDigiLockerUrl: builder.mutation<DigiLockerResponse, void>({
      query: () => ({
        url: 'http://localhost:3002/api/v1/digilocker/createUrl',
        method: 'POST',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    verifyEAadhaar: builder.mutation<EAadhaarResponse, EAadhaarRequest>({
      query: (body) => ({
        url: 'http://localhost:3002/api/v1/eaadhaar-new',
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const { useCreateDigiLockerUrlMutation, useVerifyEAadhaarMutation } = digiLockerApi; 