import {
  AssetDetails,
  AssetListingItem,
  FileUpload,
  LocationWithAddress,
} from '@/types';

export interface TrainingListingItem extends AssetListingItem {
  id: string;
  // primaryLocation: Location;
}

export type TrainingDocument = {
  trainingId: string;
} & FileUpload;

export type TrainingDetails = {
  primaryLocation: LocationWithAddress;
  isWishlisted: boolean;
} & AssetDetails;

export enum TrainingManagementAction {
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
  VIEW_REMARKS = 'VIEW_REMARKS',
}
