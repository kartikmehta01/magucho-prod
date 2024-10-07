import {
  AssetDetails,
  AssetListingItem,
  FileUpload,
  LocationWithAddress,
} from '@/types';

export interface ProductDetails extends AssetDetails {
  actualPrice: number;
  basePrice: number;
  maxDays: number | null;
  minDays: number | null;
  turnAround: number | null;
  documents: ProductDocument[];
  serviceLocations?: LocationWithAddress[];
}

export type ProductDocument = {
  productId?: string;
} & FileUpload;

export type ProductListingItem = {
  id: string;
  basePrice: string;
} & AssetListingItem;

export enum ProductManagementAction {
  NONE = 'NONE',
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  DETAILS = 'DETAILS',
  UNLISTED = 'UNLISTED',
  EDIT = 'EDIT',
  REVIEW_REQUESTED = 'REVIEW_REQUESTED',
  DELETE = 'DELETE',
  PENDING = 'PENDING',
  WITHDRAW = 'WITHDRAW',
}

export enum AdminAssetActions {
  NONE = 'NONE',
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  DETAILS = 'DETAILS',
  UNLISTED = 'UNLISTED',
  EDIT = 'EDIT',
  REVIEW_REQUESTED = 'REVIEW_REQUESTED',
  DELETE = 'DELETE',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  VIEW_REMARKS = 'VIEW_REMARKS',
}

export type AllProductFilters = {
  categories: string[];
  sortFilter: string;
};

export type ProductDetailQuery = {
  slug: string;
};
