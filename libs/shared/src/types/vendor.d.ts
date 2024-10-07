export enum ReferralTabsType {
  New_Request = 'request',
  Approved = 'approved',
  Pre_Approved = 'pre-aproved',
}

export interface ICompanyContacts {
  id: string;
  name: string;
  email: string;
  countryCode: string;
  contactNumber: string;
  isAdmin: boolean;
}

export interface ICompanyAddress {
  id: string;
  name: string;
  streetAddress: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  isVerified: boolean;
}

export interface CompanyProfileInfoType {
  slug: string;
  email: string;
  displayName: string;
  description: string;
  website: string;
  businessIndustry: string;
  countryCode: string;
  contactNumber: string;
  isIdentityVerified: boolean;
  isAddressVerified: boolean;
  logo: {
    basePath: string;
    fileName: string;
    publicUrl: string;
  };
  avgRating: number;
  trainingsPublished: any[]; // Adjust the type based on the actual structure
  productsPublished: any[]; // Adjust the type based on the actual structure
  experiencesPublished: any[]; // Adjust the type based on the actual structure
  companyContacts: ICompanyContacts[];
  companyAddresses: ICompanyAddress[];
}
