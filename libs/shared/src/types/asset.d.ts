import { OptionProps } from 'react-select';
import { FileUpload } from './file';
import { ImageUpload } from './image';
import { LocationWithAddress } from './location';

export enum AssetSort {
  PRICE_HIGH_TO_LOW = 'PRICE_HIGH_TO_LOW',
  PRICE_LOW_TO_HIGH = 'PRICE_LOW_TO_HIGH',
  POPULARITY = 'POPULARITY',
  NEWEST_ARRIVAL = 'NEWEST_ARRIVAL',
  NAME_ASCENDING = 'NAME_ASCENDING',
  NAME_DESCENDING = 'NAME_DESCENDING',
}

export enum AssestTypes {
  PRODUCT = 'product',
  EXPERIENCE = 'experience',
  TRAINING = 'training',
}

export type AssetFilter = {
  search?: string;
  categories?: string[];
  minPrice?: number;
  maxPrice?: number;
  price?: string;
  tags?: string[];
  locations?: string[];
  vendors?: string[];
  page?: number;
  pageSize?: number;
  limit?: number;
  sort?: string;
  assetType?: AssestTypes | string;
  status?: string;
  serviceLocation?: string;
  state?: string;
  city?: string;
  where?: string;
  startDate?: string;
  endDate?: string;
  assetId?: string;
  slotId?: string;
  showExpired?: boolean;
};
export interface BaseFilter {
  search?: string;
  companyId?: string;
  searchColumns?: string[];
  page?: number;
  limit?: number;
  where?: string;
  sort?: string;
  dateRange?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  bookingDateRange?: string;
  bookingEndDate?: string;
  bookingStartDate?: string;
  scheduleDateRange?: string;
  scheduleStartDate?: string;
  scheduleEndDate?: string;
}

export type AssetInfoSection = {
  title: string;
  order: number;
  description: string;
  trainingId: string;
  id: string;
};

export type AssetListingItem = {
  id?: string;
  name: string;
  slug: string;
  shortDescription: string;
  tags: string[];
  quantity: number;
  assetType: string;
  status: string;
  primaryImagePublicUrl: string | StaticImageData;
  companyName: string;
  categoryName: string;
  categoryId: string;
  endDate?: string;
  startDate?: string;
  bookingPrice: number;
  assetId?: string;
  isWishlisted?: boolean;
  ratingsSum: number;
  ratingsCount: number;
  avgRating?: number;
  statusHistory?: StatusHistory[];
  primaryLocation?: LocationWithAddress;
};

export enum ReferralSourceType {
  REFERRAL = 'REFERRAL',
  WEBSITE = 'WEBSITE',
  WHITELIST = 'WHITELIST',
}

export enum ReferralRequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export interface AssetDetails {
  asset: any;
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  quantity: number;
  status: string;
  totalReviews: number;
  avgRating: number;
  displayPriority: number;
  tags: string[];
  startDate: string;
  taxSlabId: string;
  companyId: string;
  categoryId: string;
  categoryName: string;
  duration?: number;
  companyName?: string;
  companySlug?: string;
  endDate: string;
  infoSections: AssetInfoSection[];
  locationList?: LocationWithAddress[];
  primaryLocation?: LocationWithAddress;
  serviceLocations?: LocationWithAddress[];
  images: ImageUpload[];
  documents: FileUpload[];
  bookingPrice: number;
  isWishlisted?: boolean;
  assetId?: string;
  assetType?: string;
  basePrice?: number;
  actualPrice?: number;
  isRequestOnly: boolean;
  requestStatus?: ReferralRequestStatus;
  priceOptions: PriceOptionDto[];
  isApproved: boolean;
  statusHistory?: StatusHistory[];
}

export interface ReferralResp {
  id: string;
  userId: string;
  fullName: string;
  assetId: string;
  assetType: AssestTypes;
  assetName: string;
  updatedAt: Date | string;
  primaryImagePublicUrl: string;
  email: string;
  message: string;
  source: ReferralSourceType;
  requestStatus: ReferralRequestStatus;
  companyId: string;
}

export interface ReferralFilters {
  requestStatus?: string | null;
  source?: string;
  limit: number;
  page: number;
  where?: string;
  sort?: string;
}

export interface ReferralAssetResp {
  isRequestOnly: boolean;
  referralUrl: string;
}

export interface MakeAssetReferral {
  url: string;
  isRequestOnly: boolean;
  whitelistedEmails?: string[];
  isPublic?: boolean;
  all?: boolean;
}

export interface ReferralCreate {
  message: string;
  source: ReferralSourceType;
  referralCode?: string;
}

export enum AssetFilterAction {
  NONE = 'NONE',
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  UNLISTED = 'UNLISTED',
}

export interface PriceOptionDto {
  name: string;
  description: string;
  price: number;
  isDefault: boolean;
  isActive?: boolean;
}
export interface CommissionPricing {
  commission: number;
  basePrice: number;
  minPrice: number;
  maxPrice: number;
  tax?: OptionProps;
}

export interface PriceOptionResp extends PriceOptionDto {
  id: string;
}

export interface PriceDefinedDto {
  minPrice: number;
  maxPrice: number;
  taxPrice: number;
  commission: number;
}

export interface PriceDefinedResp extends PriceDefinedDto {
  id?: string;
}
