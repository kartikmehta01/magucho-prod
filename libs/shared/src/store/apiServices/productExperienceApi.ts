import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import { Response } from '@/types';
import { ProductDetails } from '@/features/product/types';

export interface ProductExperienceResponse {
  id: string;
  product: ProductDetails;
  experienceId: string;
  createdAt: Date;
  updatedAt: Date;
  primaryPincodes: string[];
  secondaryPincodes: string[];
}

export const productExperienceAPI = createApi({
  reducerPath: 'ProductExperience',
  baseQuery,
  endpoints: (builder) => ({
    getExperienceProduct: builder.mutation<Response<ProductExperienceResponse>, { experienceId: string }>({
      query: ({ experienceId }) => ({
        url: APIS_ENDPOINTS.productExperienceApiEndpoints.GET_EXPERIENCE_PRODUCT.replace(':experienceId', experienceId),
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),

    addProductToExperience: builder.mutation<Response<ProductExperienceResponse>, { 
      experienceId: string;
      productId: string;
    }>({
      query: ({ experienceId, productId }) => ({
        url: APIS_ENDPOINTS.productExperienceApiEndpoints.ADD_PRODUCT_TO_EXPERIENCE.replace(':experienceId', experienceId),
        method: 'POST',
        body: { productId },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),

    removeProductFromExperience: builder.mutation<void, { experienceId: string }>({
      query: ({ experienceId }) => ({
        url: APIS_ENDPOINTS.productExperienceApiEndpoints.REMOVE_PRODUCT_FROM_EXPERIENCE.replace(':experienceId', experienceId),
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getCompanyProducts: builder.mutation<Response<ProductDetails[]>, void>({
      query: () => ({
        url: `${APIS_ENDPOINTS.productExperienceApiEndpoints.GET_COMPANY_PRODUCTS}`,
        method: 'GET',
      }),
    }),
    updateProductExperience: builder.mutation<Response<ProductExperienceResponse>, { 
      experienceId: string;
      primaryPincodes: string[];
      secondaryPincodes: string[];
    }>({
      query: ({ experienceId, primaryPincodes, secondaryPincodes }) => ({
        url: APIS_ENDPOINTS.productExperienceApiEndpoints.UPDATE_PRODUCT_EXPERIENCE.replace(':experienceId', experienceId),
        method: 'PUT',
        body: { primaryPincodes, secondaryPincodes },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useGetExperienceProductMutation,
  useAddProductToExperienceMutation,
  useRemoveProductFromExperienceMutation,
  useGetCompanyProductsMutation,
  useUpdateProductExperienceMutation,
} = productExperienceAPI;
