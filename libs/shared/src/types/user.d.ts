import { BasicImageData } from './image';

export type User = {
  userDetails: OtherUserDetails;
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  countryCode: string;
  contactNumber: string | null;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isActive: boolean;
  authType: string;
  profilePic: BasicImageData;
  designation?: string;
  dateOfBirth: string;
  userName?: string | null;
  isKycVerified?: boolean;
  ratingsSum?: number;
  ratingsCount?: number;
  avgRating?: number;
  trustCirclesCompleted?: number;
};

export enum FilterTypes {
  TAGS = 'TAGS',
  CATEGORY = 'CATEGORY',
  AVAILABILITY = 'AVAILABILITY',
  LOCATION = 'LOCATION',
  VENDOR = 'VENDOR',
  PRICE = 'PRICE',
}

export type LoggedInUser = {
  isLoggedIn: boolean;
  user: User;
};

export type PasswordUpdate = {
  oldPassword: string;
  newPassword: string;
};

export type ProfileUpdate = {
  firstName?: string;
  lastName?: string;
  profilePic?: BasicImageData;
  designation?: string;
};
export type OtherUserDetails = {
  maritalStatus: string;
  children: number;
  interests: string[];
};

export interface UserProfileInfo {
  id: string;
  email: string;
  userName: string;
  contactNumber: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  avgRating: number;
  fullName: string;
  phoneNumber: string;
  companyId: string | null;
  trainingsCompleted: number;
  isProductVendor: boolean;
  isTrainer: boolean;
  isExperienceVendor: boolean;
  endorsementCount: number;
  trustCircleCount: number;
  trustCirclesCompleted: number;
  profilePic?: string;
}

export interface TrainingCompleted {
  name: string;
  slug: string;
  shortDescription: string;
  categoryId: string;
  companyId: string;
  primaryImagePublicUrl: string;
  date?: string;
}
