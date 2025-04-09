import {
  AssestTypes,
  BasicRequestParmsWithId,
  Identifiable,
  SortOrder,
} from '@/types';
import {
  CheckAvailaibilityResp,
  DaySlotOptionResp,
  ScheduleDays,
  SlotScheduleDays,
} from '@/features/AssetDetails/types';

import { OptionsProps } from '@/elements/Select';
import { PolicyDetail } from '@/features/vendor/types';
import { PriceCount } from '../components/BookingButton';
import moment from 'moment';

export type SlotPriceOptionArray = {
  id?: string;
  priceOptionId: string;
  quantity: number;
  price: number;
  isEnable?: boolean;
  name?: string;
};

export type SlotPriceOptionType = {
  forSlotId: string;
  priceOption: SlotPriceOptionArray[];
};

export interface BookingInfoType {
  startDate: string | Date;
  endDate: string | Date;
}

export interface BookingAssetInfo {
  id: string;
  image: string;
  name: string;
  typeOfAsset: AssestTypes;
  slug: string;
  bookingQuantity?: number;
  availableQuantity?: number;
  price?: number;
}
export interface IContactInfo {
  billingFirstName: string;
  billingLastName?: string;
  addressId?: string;
  comment?: string;
  isGift?: boolean;
  contactNumber?: string;
  email?: string;
}
export type BookingStoreType = {
  scheduling: ScheduleDays[];
  currentBooking?: BookingInfoType;
  bookingInfo?: ResponseBooking;
  contactInfo?: IContactInfo;
  assetInfo?: BookingAssetInfo;
  priceDetails?: PriceCount[];
  showCalender: boolean;
  slotScheduling?: SlotScheduleDays;
  selectedSlot?: DaySlotOptionResp;
  slotPriceOptionSelected?: SlotPriceOptionType;
  refetchSchedule: boolean;
  persistRazorpayOpenInstance: boolean;
  availabilityResponse?: CheckAvailaibilityResp;
};

export type CheckoutPriceOption = {
  priceOptionId: string;
  customPriceId?: string;
  quantity: number;
};

export type CheckoutMultipleProduct = {
  slug: string;
  quantity: number;
};

export interface ResponseBooking extends CheckoutReqBody {
  bookingNumber: string;
  orderId: string;
  pgOrderId: string;
  amount?: string;
  bookingStartTime?: moment.Moment;
}

export type CheckoutReqBody = {
  assetType: string;
  assetId: string;
  scheduleId: string;
  slotId: string;
  options: CheckoutPriceOption[];
  products?: CheckoutMultipleProduct[];
  startDate?: string | Date;
  endDate?: string | Date;
  email: string;
  countryCode: string;
  contactNumber: string;
  billingFirstName: string;
  billingLastName?: string;
  billingAddress1: string;
  billingAddress2?: string;
  billingCity: string;
  billingState: string;
  billingCountry: string;
  billingPostalCode: string;
  isGift?: true;
  comment?: string;
};
export interface RefundRequestDetailsBody extends BasicRequestParmsWithId {
  bookingId: string;
}

export enum BookingActions {
  VIEW_DETAILS = 'VIEW_DETAILS',
  MODIFY_BOOKING = 'MODIFY_BOOKING',
  MARK_AS_COMPLETED = 'MARK_AS_COMPLETED',
  STARTED = 'STARTED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  GENERATE_CERTIFICATE = 'GENERATE_CERTIFICATE',
  NONE = 'NONE',
  MARK_AS_NOT_COMPLETED = 'MARK_AS_NOT_COMPLETED',
  ASSIGN_MENTOR = 'ASSIGN_MENTOR',
  UPDATE_INVENTORY = 'UPDATE_INVENTORY',
}

// REQUESTED = 'REQUESTED',  to ISSUE_RAISED = 'ISSUE_RAISED',

//  APPROVED = 'APPROVED', to  ISSUE_CLOSED_WITH_REFUND = 'ISSUE_CLOSED_WITH_REFUND',

//  REJECTED = 'REJECTED', to    ISSUE_CLOSED = 'ISSUE_CLOSED',

//  DISPUTED = 'DISPUTED',  to DISPUTE_RAISED = 'DISPUTE_RAISED',

// CLOSED = 'CLOSED' to DISPUTE_CLOSED = 'DISPUTE_CLOSED' (action rejected)

// DISPUTE_CLOSED_WITH_REFUND = 'DISPUTE_CLOSED_WITH_REFUND' (action approved)

export enum RefundRequestStatus {
  ISSUE_RAISED = 'ISSUE_RAISED',
  ISSUE_CLOSED_WITH_REFUND = 'ISSUE_CLOSED_WITH_REFUND',
  ISSUE_CLOSED_AWAITING_REFUND = 'ISSUE_CLOSED_AWAITING_REFUND',
  DISPUTE_CLOSED_AWAITING_REFUND = 'DISPUTE_CLOSED_AWAITING_REFUND',
  ISSUE_CLOSED = 'ISSUE_CLOSED',
  DISPUTE_RAISED = 'DISPUTE_RAISED',
  DISPUTE_CLOSED = 'DISPUTE_CLOSED',
  DISPUTE_CLOSED_WITH_REFUND = 'DISPUTE_CLOSED_WITH_REFUND',
}
export enum PaymentStatusType {
  COMPLETED = 'COMPLETED',
  REFUND_PROCESSED = 'REFUND_PROCESSED',
  REFUND_FAILED = 'REFUND_FAILED',
}
export enum BookingRefundActions {
  VIEW = 'VIEW_DETAILS',
  ISSUE_CLOSED_WITH_REFUND = 'ISSUE_CLOSED_WITH_REFUND',
  ISSUE_CLOSED = 'ISSUE_CLOSED',
  DISPUTE_CLOSED = 'DISPUTE_CLOSED',
  DISPUTE_CLOSED_WITH_REFUND = 'DISPUTE_CLOSED_WITH_REFUND',
  NONE = 'NONE',
}

export enum ERefundActions {
  NONE = 'NONE',
  VIEW = 'VIEW_DETAILS',
}
export interface BookingStatusChangeBody {
  id: string;
  bookingStatusId: string;
  remarks: string;
  notify: boolean;
  refundAmount?: number;
  value?: number;
  comments?: string;
  fullName?: string;
  isPublic?: boolean;
  isDownloadable?: boolean;
}
export interface BookingStatusMasterData {
  id: string;
  name: string;
}
export enum BookingStatus {
  STARTED = 'STARTED',
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
  NO_SHOW = 'NO_SHOW',
  REFUND_REQUESTED = 'REFUND_REQUESTED',
  REFUNDED = 'REFUNDED',
  FAILED = 'FAILED',
  DISPUTED = 'DISPUTED',
}
export interface BookingRefundBody {
  message: string;
  status?: string;
  percentageApproved?: number;
  id?: string;
  action?: string;
}
export interface RefundedPercentageType {
  netRefundAmount: number;
  netRefundPercentage: number;
}
export interface RefundRequest {
  message: string;
  status: string;
  id: string;
  bookingId: string;
  daysAfter: number;
  isAdminApproved: boolean;
  isVendorApproved: boolean;
  percentageApproved: number | null;
  amountRefunded: number | null;
  createdAt: string;
  updatedAt: string;
  refundStatus: string;
  bookingAmount: string;
  history?: RefundRequestHistory[];
  requestNumber?: string;
}

export enum ERefundType {
  CANCELLATION = 'CANCELLATION',
  DISPUTE_RESOLUTION = 'DISPUTE_RESOLUTION',
}

export enum ERefundStatusType {
  PENDING = 'PENDING',
  PROCESSED = 'PROCESSED',
  FAILED = 'FAILED',
}

export interface IRefundRespError {
  code: string;
  step: string;
  reason: string;
  source: string;
  description: string;
}

export interface IRefundResp {
  id: string;
  refundRequestId?: string;
  payoutId?: string;
  pgPaymentId: string;
  pgRefundId: string;
  refundPercentage: number;
  status: ERefundStatusType;
  bookingNumber: string;
  bookingTotal: number;
  amountRefunded: number;
  assetId: string;
  refundType: ERefundType;
  createdAt: string | Date;
  updatedAt: string | Date;
  userName: string;
  assetName: string;
  error: IRefundRespError;
  userId: string;
  refundNumber: string;
}

export interface RefundRequestHistory {
  id: string;
  assetName: string;
  assetType: string;
  userName: string;
  createdAt: string;
  createdById: string;
  createdByRole: string;
  refundRequestId: string;
  requestNumber: string;
  bookingAmount: string;
  bookingNumber: string;
  status: RefundRequestStatus;
  message: string;
  bookingId: string;
}
export enum BookingTotalType {
  TAX = 'TAX',
  SUB_TOTAL = 'SUB_TOTAL',
}
export interface BookingTotal {
  rate: number;
  amount: number | string;
  description: string;
  type: BookingTotalType;
}
export interface BookingQuoteDetails {
  value: number;
  days: number;
  hours: number;
  order: number;
  bookingAmount: number;
  refundAmount: number;
}
export interface BookingCancelBody extends Identifiable {
  refundAmount?: number;
  value?: number;
  comments?: string;
}

export interface BookedAssetResp extends Identifiable {
  total: number;
  bookingNumber: string;
  bookingTotal: BookingTotal[];
  createdAt: string;
  paymentStatus: string;
  bookingId: string;
  fullName: string;
  status: BookingStatus;
  assetName: string;
  pickupTime?: string;
  assetImage: string;
  invoiceNumber: string;
  assetPrimaryImage?: string;
  shortDescription: string;
  assetType: AssestTypes;
  email: string;
  countryCode: string;
  assetId?: string;
  paymentMethod?: string;
  userId?: string;
  invoiceDate?: string;
  closureDate?: string;
  contactNumber: string;
  billingFirstName: string;
  billingLastName?: string;
  billingAddress1: string;
  billingAddress2?: string | null;
  billingCity: string;
  billingState: string;
  billingCountry: string;
  billingPostalCode: string;
  bookingDate: string | Date;
  isGift?: true;
  comment?: string;
  schedule: BookedAssetSchedule;
  scheduleFrom: string | Date;
  scheduleTo: string | Date;
  options: BookedAssetPriceOption[];
  companyName?: string;
  companySlug?: string;
  companyId?: string;
  fileName?: string;
  basePath?: string;
  invoiceBasePath?: string;
  invoiceFileName?: string;
  refundPolicies: PolicyDetail[];
  refundRemarks: string;
  isGstRegisteredVendor: boolean;
  phoneNumber?: string;
  feedback?: BookingFeedback;
  failureRemarks?: string;
  failureReason?: string;
  vendorName?: string;
  vendorEmail?: string;
  inventoryIdentifier?: string;
  productId?: string;
  mentorName?: string;
  assignedMentorId?: string;
  secretaryPhone?: string;
  secretaryName?: string;
  secretaryId?: string;
  deliveryDetails?: DeliveryDetails;
  driveExperienceStatus?: string;
}

export interface DeliveryDetails {
  address: string;
  pincode: string;
  alternatePhone?: string;
  deliveryLatitude?: number;
  deliveryLongitude?: number;
}

export interface BookingFeedback {
  remarks: string;
  individualFeedback: {
    question: string;
    rating: number;
  }[];
  questions: {
    question: string;
    answer: string;
  }[];
  images: {
    assetId: string;
    uploadUrl: string;
  }[] | null;
  videos: {
    assetId: string;
    uploadUrl: string;
  }[] | null;
}


export interface CertificateItem {
  id: string;
  certificateNumber: string;
  fullName: string;
  assetName: string;
  createdAt: string;
  isPublic: boolean;
  fileName: string;
  basePath: string;
  isDownloadable: boolean;
}

export interface IBookingDateRangeParms {
  bookingRange: OptionsProps[];
  scheduleRange: OptionsProps[];
}

export type BookingPossibleFilters = {
  search?: string;
  fullName?: string;
  bookingDateRange?: string;
  assetType?: AssestTypes;
  status?: BookingStatus;
  bookingStartDate?: string | Date;
  bookingEndDate?: string | Date;
  scheduleDateRange?: string;
  scheduleStartDate?: string | Date;
  scheduleEndDate?: string | Date;
};

export const AssetTypeOptions = [
  { label: 'Select Asset Type', value: '' },
  { label: 'Experience', value: AssestTypes.EXPERIENCE },
  { label: 'Training', value: AssestTypes.TRAINING },
];

export const BookingStatusOptions = [
  { label: 'Select Booking Status', value: '' },
  { label: 'Confirmed', value: BookingStatus.CONFIRMED },
  { label: 'Cancelled', value: BookingStatus.CANCELLED },
  { label: 'Completed', value: BookingStatus.COMPLETED },
  { label: 'Started', value: BookingStatus.STARTED },
  { label: 'Pending', value: BookingStatus.PENDING },
  { label: 'No Show', value: BookingStatus.NO_SHOW },
];

export const BookingStatusRefundOptions = [
  { label: 'All', value: '' },
  { label: 'ISSUE RAISED', value: RefundRequestStatus.ISSUE_RAISED },
  {
    label: 'ISSUE CLOSED WITH REFUND',
    value: RefundRequestStatus.ISSUE_CLOSED_WITH_REFUND,
  },
  {
    label: 'ISSUE CLOSED AWAITING REFUND',
    value: RefundRequestStatus.ISSUE_CLOSED_AWAITING_REFUND,
  },
  {
    label: 'DISPUTE CLOSED AWAITING REFUND',
    value: RefundRequestStatus.DISPUTE_CLOSED_AWAITING_REFUND,
  },
  { label: 'ISSUE CLOSED', value: RefundRequestStatus.ISSUE_CLOSED },
  { label: 'DISPUTE RAISED', value: RefundRequestStatus.DISPUTE_RAISED },
  {
    label: 'DISPUTE CLOSED WITH REFUND',
    value: RefundRequestStatus.DISPUTE_CLOSED_WITH_REFUND,
  },
  { label: 'DISPUTE CLOSED', value: RefundRequestStatus.DISPUTE_CLOSED },
];

export const BookingSortOptions: OptionsProps[] = [
  {
    label: 'Featured',
    value: 'Featured',
  },
  {
    label: 'Price High To Low',
    value: JSON.stringify([{ total: SortOrder.descending }]),
  },
  {
    label: 'Price Low To High',
    value: JSON.stringify([{ total: SortOrder.ascending }]),
  },
  {
    label: 'Name Ascending',
    value: JSON.stringify([{ assetName: SortOrder.ascending }]),
  },
  {
    label: 'Name Descending',
    value: JSON.stringify([{ assetName: SortOrder.descending }]),
  },
  {
    label: 'Orders Recently',
    value: JSON.stringify([{ createdAt: SortOrder.descending }]),
  },
  {
    label: 'Orders Updated',
    value: JSON.stringify([{ updatedAt: SortOrder.descending }]),
  },
];

export interface BookedAssetSchedule {
  startDate: string | Date;
  endDate: string | Date;
  startTime?: string;
  endTime?: string;
}

export interface BookedAssetPriceOption extends Identifiable {
  name: string;
  price: number;
  quantity: number;
}
export interface BookedAssetHistory extends Identifiable {
  createdAt: string;
  bookingStatus: string;
  fullName: string;
  createdById: string;
  bookingId: string;
  orderHistoryId: string | null;
  remarks: string | null;
  notify: boolean;
  email: string;
}
export interface GetBookingPdfBody {
  uploadCategory?: string;
  fileName?: string;
  basePath?: string;
  operationType: string;
}

export type PostOfficeType = {
  Name: string;
  Description: string | null;
  BranchType: string;
  DeliveryStatus: string;
  Circle: string;
  District: string;
  Division: string;
  Region: string;
  Block: string;
  State: string;
  Country: string;
  Pincode: string;
};

export type PincodeApiResponse = {
  Message: string;
  Status: string;
  PostOffice: PostOfficeType[] | null;
};

export type RefundPolicyResp = {
  id?: string;
  nonRefundable: boolean;
  refundRemarks: string;
  refundPolicies: PolicyDetail[];
};
export interface IGetAllBookingsRequestParams {
  search?: string;
  url?: string;
  page?: number;
  status?: string;
  limit?: number;
  where?: string;
  sort?: string;
  assetType?: string;
  bookingDateRange?: string;
  bookingEndDate?: string;
  bookingStartDate?: string;
  scheduleDateRange?: string;
  scheduleStartDate?: string;
  scheduleEndDate?: string;
}

export interface SubmitProductExperienceFeedbackBody {
  bookingId: string;
  remarks: string;
  individualFeedback: {
    question: string;
    rating: number;
  }[];
  questions: {
    question: string;
    answer: string;
  }[];
  images: {
    assetId: string;
    uploadUrl: string;
  }[] | null,
  videos: {
    assetId: string;
    uploadUrl: string;
  }[] | null;
}

export interface CancelProductExperienceFeedbackBody {
  bookingId: string;
  remarks: string;
  reason: string;
}

export interface CreateManualBookingDto {
  experienceAndQuantity: {
      productId: string;
      vendorId?: string;
      scheduledFrom: Date;
      scheduledTo: Date;
      identifier?: string;
      pickupTime: string;
  };
  deliveryLocation: {
      city: string;
      country: string;
      state: string;
      address: string;
      pincode: string;
  };
  userDetails: {
      guestName: string;
      guestEmail: string;
      guestMobile: string;
  };
  slotType: string;
  autoAssignProduct?: boolean;
  campaignCode?: string;
}