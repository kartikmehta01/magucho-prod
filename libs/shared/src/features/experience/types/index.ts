import {
  AssetDetails,
  AssetListingItem,
  FileUpload,
  Identifiable,
  LocationWithAddress,
} from '@/types';

export interface ExperienceDetails extends AssetDetails {
  primaryLocation: LocationWithAddress;
  locationList: LocationWithAddress[];
}
export interface CertificateItemType {
  certificate: string;
  isPublic: boolean;
  isDownloadable: boolean;
}
export interface UpdateStatusBody {
  status: string;
  remarks?: string;
}
export interface StatusHistory extends Identifiable {
  status: string; // Assuming "PUBLISHED" is one of the possible statuses
  remarks: string | null;
  createdAt: string | Date; // Assuming ISO 8601 date format
}
export type ExperienceListingItem = {
  id: string;
  primaryLocation: LocationWithAddress;
  bookingPrice: number;
} & AssetListingItem;

export type ExperienceDocumentsType = {
  experienceId: string;
} & FileUpload;

export enum ExperienceManagementAction {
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

export const PossibleStatus = [
  { label: 'ALL', value: 'NONE' },
  { label: 'DRAFT', value: 'DRAFT' },
  { label: 'PUBLISHED', value: 'PUBLISHED' },
  { label: 'UNLISTED', value: 'UNLISTED' },
];
