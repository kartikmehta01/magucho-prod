import { OptionsProps } from '@/elements/Select';
import { TypeOfOgranisation } from '@/features/VendorCreation/types';
import { ExperienceDetails } from '@/features/experience/types';
import { ProductDetails } from '@/features/product/types';
import { TrainingDetails } from '@/features/training/types';
import { FieldErrors } from 'react-hook-form';
export enum OrganizationTypes {
  COMPANY_PARTNERSHIP = 'COMPANY_PARTNERSHIP',
  PROPRIETORSHIP = 'PROPRIETORSHIP',
  INDIVIDUAL = 'INDIVIDUAL',
}
export enum buttonTypes {
  button = 'button',
  submit = 'submit',
}

export enum KycType {
  AADHAAR = 'AADHAAR',
  PAN = 'PAN',
  GST = 'GST',
  CIN = 'CIN',
  PHONE = 'PHONE',
}

export enum Steps {
  step1 = 'STEP1',
  step2 = 'STEP2',
  step3 = 'STEP3',
  step4 = 'STEP4',
  step5 = 'STEP5',
}

export enum KycStep {
  INIT = 'INIT',
  GENERATE_OTP = 'GENERATE_OTP',
  VALIDATE = 'VALIDATE',
}

export interface ErrorMessageType {
  unmatched?: string[];
  matched?: {};
  statusCode?: number;
  isValidated?: boolean;
  validates?: string[];
}
export interface DocumentsData {
  organizationType: TypeOfOgranisation;
  item: OptionsProps;
}

export type AddressInfoMessage = {
  name: string;
  city: string;
  country: string;
  postalCode: string;
  state: string;
  streetAddress: string;
  isVerified: boolean;
};

export type IdentityInfoMessage = {
  kycType: string;
  idNumber: string;
};

export interface ProfileIfoStepPageProps extends ProfileInfoBasicsPageProps {
  VendorDetails?: ExperienceDetails | TrainingDetails;
  is_submit?: boolean;
}
export interface ProductCreateStepPageProps extends ProfileInfoBasicsPageProps {
  VendorDetails?: ProductDetails;
}
export interface ProfileInfoBasicsPageProps {
  pre?(): void;
  setAssestId?(assestId: string): void;
  next?(): void;
  type: buttonTypes;
  cancle(): void;
  vendorId?: string | null;
}
export interface ValidationType {
  errors: FieldErrors;
  register: any;
}

interface CompanyDocumentsType {
  [key: string]: OptionType[] | string[];
}
interface OptionType {
  label: string;
  value: string;
}
interface DocumentsType {
  [key: string]: OptionType;
}
export enum TypeOfVerification {
  IDENTITY = 'identity',
  ADDRESS = 'address',
}
export enum VerifcationTypes {
  IDENTITY = 'IDENTITY',
  ADDRESS = 'ADDRESS',
}
export enum DocTypeAddress {
  GST = 'GST',
  AADHAR = 'AADHAAR',
  CIN = 'CIN',
}
export enum DocTypeIdentity {
  GST = 'GST',
  PAN = 'PAN',
  AADHAR = 'AADHAAR',
}

// Define a type for the documents
export type DocumentType = { label: string; value: string };

// Create an object containing document types
const DocumentLabelsIdentity: { [key in DocTypeIdentity]: DocumentType } = {
  [DocTypeIdentity.GST]: {
    label: 'GST Number',
    value: DocTypeIdentity.GST,
  },
  [DocTypeIdentity.PAN]: {
    label: 'PAN Number',
    value: DocTypeIdentity.PAN,
  },
  [DocTypeIdentity.AADHAR]: {
    label: 'AADHAAR Number',
    value: DocTypeIdentity.AADHAR,
  },
};
// Assuming OrganizationTypes and CompanyDocumentsType are defined elsewhere
export const IdentityDocuments: CompanyDocumentsType = {
  [OrganizationTypes.INDIVIDUAL]: [
    DocumentLabelsIdentity[DocTypeIdentity.PAN],
    DocumentLabelsIdentity[DocTypeIdentity.AADHAR],
  ],
  [OrganizationTypes.PROPRIETORSHIP]: [
    DocumentLabelsIdentity[DocTypeIdentity.GST],
    DocumentLabelsIdentity[DocTypeIdentity.PAN],
  ],
  [OrganizationTypes.COMPANY_PARTNERSHIP]: [
    DocumentLabelsIdentity[DocTypeIdentity.GST],
    DocumentLabelsIdentity[DocTypeIdentity.PAN],
  ],
};
const DocumentLabelsAddress: { [key in DocTypeAddress]: DocumentType } = {
  [DocTypeAddress.GST]: {
    label: 'GST Number',
    value: DocTypeAddress.GST,
  },
  [DocTypeAddress.AADHAR]: {
    label: 'AADHAAR Number',
    value: DocTypeAddress.AADHAR,
  },
  [DocTypeAddress.CIN]: {
    label: 'CIN Number',
    value: DocTypeAddress.CIN,
  },
};
// Assuming OrganizationTypes and CompanyDocumentsType are defined elsewhere
export const AddressDocuments: CompanyDocumentsType = {
  [OrganizationTypes.INDIVIDUAL]: [
    DocumentLabelsAddress[DocTypeAddress.AADHAR],
  ],
  [OrganizationTypes.PROPRIETORSHIP]: [
    DocumentLabelsAddress[DocTypeAddress.GST],
    DocumentLabelsAddress[DocTypeAddress.CIN],
  ],
  [OrganizationTypes.COMPANY_PARTNERSHIP]: [
    DocumentLabelsAddress[DocTypeAddress.GST],
    DocumentLabelsAddress[DocTypeAddress.CIN],
  ],
};
