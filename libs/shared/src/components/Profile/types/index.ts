export enum ProfilInfoTabs {
  PERSONAL = 'personal',
  ADDRESS = 'address',
  SHIPPING = 'shipping',
  SECURITY = 'security',
  KYC = 'kyc',
  OTHER_DETAILS = 'Other_Details',
}

export interface tabsDetails {
  label: string;
  id: string;
  render: () => React.ReactNode;
}

export enum DocTypeIdentityUser {
  AADHAR = 'AADHAAR',
}
