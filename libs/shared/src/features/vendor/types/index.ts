import { AssestTypes, FileUpload, ImageUpload, Updateble } from '@/types';
import { Dispatch, SetStateAction } from 'react';

import { ExperienceDetails } from '@/features/experience/types';
import { ProductDetails } from '@/features/product/types';
import { TrainingDetails } from '@/features/training/types';

export enum buttonTypes {
  button = 'button',
  submit = 'submit',
}
export interface PolicyDetail {
  id?: string;
  value: number;
  days: number;
  hours: number;
  order: number;
}
export enum RefundActions {
  SAVE = 'SAVE',
  EDIT = 'EDIT',
}
export interface MinMaxType {
  value: number;
  totalHours: number;
}
export interface MinMaxResult {
  min: MinMaxType;
  max: MinMaxType;
}

export interface RefundUrlsProps {
  experience: string;
  training: string;
  product: string;
}
export interface AssetCreateStepPageProps extends AssetCreateBasicsPageProps {
  assetDetails?: ExperienceDetails | TrainingDetails | ProductDetails;
}

export interface ProductCreateStepPageProps extends AssetCreateBasicsPageProps {
  assetDetails?: ProductDetails;
}
export interface StepperDataType {
  steps: string[];
  descriptionOfEachStep: {
    [key: string]: {
      name: string;
      description: string;
    };
  };
  labels: string[];
}
export interface AssetCreateBasicsPageProps {
  pre?(): void;
  setAssestId?(assestId: string): void;
  next?(): void;
  type?: buttonTypes;
  setActiveStep?: Dispatch<SetStateAction<string>>;
  cancle(): void;
  assetId?: string | null;
  typeOfAssest: AssestTypes;
  reFetch?: Dispatch<SetStateAction<boolean>>;
  setModalOpen: Dispatch<SetStateAction<boolean>>;
  modalOpen: boolean;
  isAssetApproved: () => boolean;
  slug?: string | null;
}

export interface AssetDynamicSectionTypes extends Updateble {
  order: number;
  title: string;
  description: string;
}

type LocationInputTypes = {
  name?: string;
  address: string;
  lat?: number | null;
  long?: number | null;
  city: string;
  state: string;
};

interface CommonAssetStep1Base {
  url?: string;
  name: string;
  description?: string;
  shortDescription: string;
  categoryId: string;
  companyId?: string;
  images: ImageUpload[];
  tags?: (string | undefined)[];
  startDate?: string | Date;
  endDate?: string | Date;
  quantity?: number;
  displayPriority?: number;
  methodType?: string;
}
interface AssetRegistraionStep1Base extends CommonAssetStep1Base {
  primaryLocation: LocationInputTypes;
}

export interface CreateAssetStep1ApiRequest extends AssetRegistraionStep1Base {
  bookingPrice: number;
  locationName?: string;
  locationname?: string;
  addressdetails?: string;
}

export interface CreateProductStep1Request extends CommonAssetStep1Base {
  basePrice: number;
  actualPrice?: number | null;
  // minDays: number;
  // maxDays: number;
  // turnAround: number;
  locations?: string[];
}

export interface CreateAssetStep2ApiRequest {
  url?: string;
  sections: AssetDynamicSectionTypes[];
  assetId?: string | null;
}

export interface CreateAssetStep3ApiRequest {
  url?: string;
  documents: FileUpload[];
  assetId?: string | null;
}

export interface CreateAssetStep4ApiRequest {
  url?: string;
  locations?: LocationInputTypes[];
  assetId?: string | null;
}

export type VendorOnboardingForm = {
  email: string;
  name: string;
  countryCode: string;
  contactNumber?: string;
  description: string;
  website?: string;
  businessIndustry: string;
  organizationType: string;
};

export interface VerifyVendorKycType {
  kycType: string;
  kycStep: string;
  idNumber: string;
  count: number;
  address?: {
    name: string;
    streetAddress: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  metaData?: Record<string, any>;
}
export enum VerificationDocType {
  IDENTITY = 'identity',
  ADDRESS = 'address',
}

export interface KycListingItem {
  id: string;
  companyId: string;
  kycStep: string;
  idNumber: string;
  count: number;
  verificationStatus: string;
  kycType: string;
}
export enum StatusManagementActionVendorKyc {
  NONE = 'NONE',
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum VendorKycStatus {
  NONE = 'NONE',
  PENDING = 'PENDING',
  REJECTED = 'REJECTED',
  APPROVED = 'APPROVED',
}

export enum VendorKycTableActions {
  RESET_COUNT = 'RESET_COUNT',
  NONE = 'NONE',
}

export enum DocType {
  GST = 'GST',
  PAN = 'PAN',
  AADHAR = 'AADHAAR',
  CIN = 'CIN',
}

export interface IRefundPoliciesRequestBody {
  url: string;
  refundRemarks?: string | null;
  nonRefundable: boolean;
  policies?: PolicyDetail[];
}
