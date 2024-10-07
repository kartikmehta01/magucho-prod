import { FileUpload, ImageUpload, Updateble } from '@/types';

import { ExperienceDetails } from '@/features/experience/types';
import { ProductDetails } from '@/features/product/types';
import { TrainingDetails } from '@/features/training/types';

export enum buttonTypes {
  button = 'button',
  submit = 'submit',
}
export interface VendorCreateStepPageProps extends VendorCreateBasicsPageProps {
  VendorDetails?: ExperienceDetails | TrainingDetails;
  is_submit?: boolean;
}

export interface ProductCreateStepPageProps
  extends VendorCreateBasicsPageProps {
  VendorDetails?: ProductDetails;
}

export interface AddressType {
  id: string;
  actionType: string;
  streetAddress: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
}

export interface LogoType extends Updateble {
  fileName: string;
  basePath: string;
  publicUrl: string;
  isPrimary?: boolean;
  groupTag?: string;
  alt?: string;
}

export interface CompanyDetailsType {
  name: string;
  website?: string | null;
  displayName?: string;
  businessIndustry: string;
  address?: AddressType;
  signature?: LogoType | null;
  logo?: LogoType | null;
}

export interface VendorDetailsType {
  id?: string;
  requestId?: string;
  firstName: string;
  lastName?: string;
  countryCode?: string;
  email: string;
  contactNumber?: string;
  designation?: string;
}
export interface UpdateVendorDetailsType {
  requestId?: string;
  firstName: string;
  lastName: string;
  countryCode?: string;
  contactNumber?: string;
  designation?: string | null;
  profilePic?: {
    basePath: string;
    fileName: string;
    publicUrl: string;
  };
}
export interface UpdateVendorDetailsBodyType {
  id: string;
  VendorDetails: UpdateVendorDetailsType;
}
export interface VendorDetails extends VendorDetailsType {
  id: string;
  isEmailVerified: boolean;
  contactNumber: string;
  isPhoneVerified: boolean;
  authType: string;
  profilePic: Record<string, unknown>;
}

export interface CompanyVerifiedAddress {
  id: string;
  name: string;
  streetAddress: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  isVerified: boolean;
}

export interface CompanyType {
  id: string;
  slug: string;
  name: string;
  email: string;
  displayName: string;
  description: string;
  website?: string | null;
  businessIndustry: string;
  organizationType: TypeOfOgranisation;
  address: null | CompanyVerifiedAddress; // Address can be null or a string
  status: string;
  requestId: string;
  vendorId?: string;
  companyId?: string;
  vendorName?: string;
  vendorEmail?: string;
  profilePic?: string;
  contactNumber: string;
  isActive?: boolean;
  countryCode: string;
  isIdentityVerified?: boolean;
  isAddressVerified?: boolean;
  isPhoneVerified?: boolean;
  gstNumber: string;
  avgRating: number;
  signatureBasePath?: string;
  signatureFileName?: string;
  logo: LogoType; // Assuming logo is an object, you might want to specify its structure
}

export interface VendorCreateBasicsPageProps {
  pre?(): void;
  setAssestId?(assestId: string): void;
  next?(): void;
  type: buttonTypes;
  cancle(): void;
  VendorId?: string | null;
}

export interface VendorDynamicSectionTypes extends Updateble {
  order: number;
  title: string;
  description: string;
}

type LocationInputTypes = {
  name: string;
  address: string;
  lat: number;
  long: number;
  city: string;
  state: string;
};

interface VendorRegistraionStep1Base {
  url?: string;
  name: string;
  description: string;
  shortDescription: string;
  categoryId: string;
  companyId?: string;
  images: ImageUpload[];
  tags?: (string | undefined)[];
  startDate: string | Date;
  endDate: string | Date;
  quantity: number;
  primaryLocation: LocationInputTypes;
  displayPriority?: number;
  status: string;
}

export interface CreateVendorStep1ApiRequest
  extends VendorRegistraionStep1Base {
  bookingPrice: number;
}

export interface CreateProductStep1Request extends VendorRegistraionStep1Base {
  basePrice: number;
  actualPrice?: number;
  minDays: number;
  maxDays: number;
  turnAround: number;
  locations?: string[];
}

export interface CreateVendorStep2ApiRequest {
  url?: string;
  sections: VendorDynamicSectionTypes[];
  VendorId?: string | null;
}

export interface CreateVendorStep3ApiRequest
  extends CreateVendorStep2ApiRequest {
  documents: FileUpload[];
}

export interface CreateVendorStep4ApiRequest
  extends CreateVendorStep2ApiRequest {
  locations: LocationInputTypes[];
}

export enum TypeOfOgranisation {
  COMPANY_PARTNERSHIP = 'COMPANY_PARTNERSHIP',
  PROPRIETORSHIP = 'PROPRIETORSHIP',
  INDIVIDUAL = 'INDIVIDUAL',
}
