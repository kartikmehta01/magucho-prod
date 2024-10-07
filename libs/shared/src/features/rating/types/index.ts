import { AssestTypes } from '@/types';

export interface AttributesItem {
  id: string;
  label: string;
  name: string;
}

export interface ReviewItem {
  title: string;
  info: string;
  review: string;
  id: string;
}

export enum RatingArrtributes {
  PRODUCT = AssestTypes.PRODUCT,
  EXPERIENCE = AssestTypes.EXPERIENCE,
  TRAINING = AssestTypes.TRAINING,
  USERS = 'users',
}

export interface RatingResponse {
  label: string;
  avgValue: string;
  sum: number;
  count: number;
}

export interface RatingRequest {
  url?: string;
  page?: number;
  pageSize?: number;
}
export interface ChildReview {
  id: string;
  review: string;
  reviewType: string;
  createdAt: string;
  fullName: string;
}
export enum ReviewRatingType {
  FEEDBACK = 'FEEDBACK',
  COMMENT = 'COMMENT',
}
export interface ReviewsResponse {
  id: string;
  review: string;
  fullName: string;
  profilePic?: string;
  createdAt: Date;
  ratings: PersonalRatings[];
  childReviews: ChildReview[];
}

export interface RatingWithAtt {
  ratingAttributeId: string;
  value: number;
}

export interface PersonalRatings {
  label: string;
  value: number;
}

export interface ReviewType {
  review?: string | null;
  ratings: RatingWithAtt[];
}

export enum RatingManagementAction {
  VIEW = 'EDIT',
  DELETE = 'DELETE',
  NONE = 'NONE',
}

export enum AttributesManagementAction {
  VIEW = 'EDIT',
  DELETE = 'DELETE',
  NONE = 'NONE',
}

export enum RatingManagementActionForVendor {
  VIEW = 'EDIT',
  NONE = 'NONE',
}
