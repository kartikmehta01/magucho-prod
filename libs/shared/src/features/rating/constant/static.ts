import { APIS_ENDPOINTS } from '@/constants';
import { RatingArrtributes } from '../types';

export const pathToAttributeApiMap: { [key: string]: string } = {
  [RatingArrtributes.PRODUCT]: APIS_ENDPOINTS.attributes.PRODUCT,
  [RatingArrtributes.EXPERIENCE]: APIS_ENDPOINTS.attributes.EXPERIENCE,
  [RatingArrtributes.TRAINING]: APIS_ENDPOINTS.attributes.TRAINING,
  [RatingArrtributes.USERS]: APIS_ENDPOINTS.attributes.COMPANY,
};

export const pathToCreateAttributeApiMap: { [key: string]: string } = {
  [RatingArrtributes.PRODUCT]: APIS_ENDPOINTS.RATING_ATTRIBUTES.PRODUCT.CREATE,
  [RatingArrtributes.EXPERIENCE]:
    APIS_ENDPOINTS.RATING_ATTRIBUTES.EXPERIENCE.CREATE,
  [RatingArrtributes.TRAINING]:
    APIS_ENDPOINTS.RATING_ATTRIBUTES.TRAINING.CREATE,
  [RatingArrtributes.USERS]: APIS_ENDPOINTS.RATING_ATTRIBUTES.COMPANY.CREATE,
};

export const pathToDeleteAttributeApiMap: { [key: string]: string } = {
  [RatingArrtributes.PRODUCT]: APIS_ENDPOINTS.RATING_ATTRIBUTES.PRODUCT.DELETE,
  [RatingArrtributes.EXPERIENCE]:
    APIS_ENDPOINTS.RATING_ATTRIBUTES.EXPERIENCE.DELETE,
  [RatingArrtributes.TRAINING]:
    APIS_ENDPOINTS.RATING_ATTRIBUTES.TRAINING.DELETE,
  [RatingArrtributes.USERS]: APIS_ENDPOINTS.RATING_ATTRIBUTES.COMPANY.DELETE,
};

export const pathToDeleteReviewApiMap: { [key: string]: string } = {
  product: APIS_ENDPOINTS.REVIEW_DELETE.PRODUCT,
  experience: APIS_ENDPOINTS.REVIEW_DELETE.EXPERIENCE,
  training: APIS_ENDPOINTS.REVIEW_DELETE.TRAINING,
};

export const pathToBookingReviewApi: { [key: string]: string } = {
  product: APIS_ENDPOINTS.myBookingReviews.PRODUCT,
  experience: APIS_ENDPOINTS.myBookingReviews.EXPERIENCE,
  training: APIS_ENDPOINTS.myBookingReviews.TRAINING,
};

export const pathToMyReviewApi: { [key: string]: string } = {
  product: APIS_ENDPOINTS.myReviews.PRODUCT,
  experience: APIS_ENDPOINTS.myReviews.EXPERIENCE,
  training: APIS_ENDPOINTS.myReviews.TRAINING,
};

export const pathToRatingApiMap: { [key: string]: string } = {
  product: APIS_ENDPOINTS.ratings.PRODUCT,
  experience: APIS_ENDPOINTS.ratings.EXPERIENCE,
  training: APIS_ENDPOINTS.ratings.TRAINING,
};
export const pathToReviewApiMap: { [key: string]: string } = {
  product: APIS_ENDPOINTS.reviews.PRODUCT,
  experience: APIS_ENDPOINTS.reviews.EXPERIENCE,
  training: APIS_ENDPOINTS.reviews.TRAINING,
};

export const pathToBookingReviewApiMap: { [key: string]: string } = {
  product: APIS_ENDPOINTS.bookingReviews.PRODUCT,
  experience: APIS_ENDPOINTS.bookingReviews.EXPERIENCE,
  training: APIS_ENDPOINTS.bookingReviews.TRAINING,
};

export function formatDateToCustomFormat(dateString: Date) {
  const date = new Date(dateString);
  const timeFormat: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return date.toLocaleDateString(undefined, timeFormat);
}

export const CalendarOptions:
  | string
  | (
      | 'Apple'
      | 'Google'
      | 'Yahoo'
      | 'iCal'
      | 'Microsoft365'
      | 'MicrosoftTeams'
      | 'Outlook.com'
    )[]
  | undefined = ['Apple', 'Google', 'Yahoo', 'iCal'] || undefined;

export function removeEmptyKeys<T extends Record<string, any>>(
  obj: T,
  isReplacable?: boolean,
): T {
  Object.keys(obj).forEach((key) => {
    if (obj[key] === undefined || obj[key] === '' || obj[key] === null) {
      if (isReplacable) {
        (obj as Record<string, any>)[key] = null;
      } else {
        delete obj[key];
      }
    }
  });
  return obj;
}

export const MultiTagMessages = {
  TAG_LENGTH: 'Tag length should be between 5 and 30 characters.',
  LIMIT: 'Cannot Add More than :maxLength',
};
