import {
  CompanyDetailsType,
  UpdateVendorDetailsType,
  VendorDetailsType,
} from '@/features/VendorCreation/types';

import { APIS_ENDPOINTS } from '@/constants';
import { CookieValueTypes } from 'cookies-next';
import { baseQuery } from '..';
import { createApi } from '@reduxjs/toolkit/query/react';

export interface CompanyUpdateDetailsType {
  CompanyDetails: CompanyDetailsType;
  companyId: CookieValueTypes;
}

export const vendorRegistrationStepsApi = createApi({
  reducerPath: 'vendorRegistrationStepsApi',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    createCompanyStep1: builder.mutation({
      query: (CompanyDetails: CompanyDetailsType) => ({
        url: `${APIS_ENDPOINTS.admin.VENDOR_REGISTRATION.STEP1.updateDetails}`,
        method: 'POST',
        body: CompanyDetails,
      }),
    }),
    getVendorRequestDetails: builder.mutation({
      query: ({ id }) => ({
        url: `${APIS_ENDPOINTS.admin.VENDOR_REGISTRATION.STEP1.getDetails}/${id}`,
        method: 'GET',
      }),
    }),
    createVendorStep2: builder.mutation({
      query: (VendorDetails: VendorDetailsType) => ({
        url: `${APIS_ENDPOINTS.admin.VENDOR_REGISTRATION.STEP2.create}`,
        method: 'POST',
        body: VendorDetails,
      }),
    }),
    updateVendor: builder.mutation({
      query: ({
        id,
        VendorDetails,
      }: {
        id: string;
        VendorDetails: UpdateVendorDetailsType;
      }) => ({
        url: `${APIS_ENDPOINTS.admin.VENDOR_REGISTRATION.STEP2.updateDetails}/${id}`,
        method: 'PATCH',
        body: VendorDetails,
      }),
    }),
    updateCompanyDetails: builder.mutation({
      query: ({ CompanyDetails, companyId }: CompanyUpdateDetailsType) => ({
        url: `${APIS_ENDPOINTS.admin.VENDOR_REGISTRATION.STEP1.updateDetails}/${companyId}`,
        method: 'PATCH',
        body: CompanyDetails,
      }),
    }),
  }),
});

export const {
  useCreateCompanyStep1Mutation,
  useGetVendorRequestDetailsMutation,
  useCreateVendorStep2Mutation,
  useUpdateVendorMutation,
  useUpdateCompanyDetailsMutation,
} = vendorRegistrationStepsApi;
