import { APIS_ENDPOINTS } from '@/constants';

export enum PriceOptiontManagementAction {
  NONE = 'NONE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
}

export type BasePriceBodyData = {
  basePrice?: number;
};

export const PriceOptionPathGetAndPost: { [key: string]: string } = {
  product: APIS_ENDPOINTS.priceOptions.product,
  experience: APIS_ENDPOINTS.priceOptions.experience,
  training: APIS_ENDPOINTS.priceOptions.training,
};

export const commissionUrl = {
  product: APIS_ENDPOINTS.adminApiEndpoints.COMMISSION.product,
  training: APIS_ENDPOINTS.adminApiEndpoints.COMMISSION.training,
  experience: APIS_ENDPOINTS.adminApiEndpoints.COMMISSION.experience,
};

export const basePriceUrl = {
  product: APIS_ENDPOINTS.vendorApiEndpoints.basePrice.product,
  training: APIS_ENDPOINTS.vendorApiEndpoints.basePrice.training,
  experience: APIS_ENDPOINTS.vendorApiEndpoints.basePrice.experience,
};

export const PriceOptionPathEditAndDelete: { [key: string]: string } = {
  product: APIS_ENDPOINTS.priceOptions.withId.product,
  experience: APIS_ENDPOINTS.priceOptions.withId.experience,
  training: APIS_ENDPOINTS.priceOptions.withId.training,
};
