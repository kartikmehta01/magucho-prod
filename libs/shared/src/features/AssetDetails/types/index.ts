import { APIS_ENDPOINTS } from '@/constants';
import { AssestTypes } from 'types/asset';
import { BookingTotal } from '@/features/Booking/types';
import { FieldErrors } from 'react-hook-form';
import { Identifiable } from 'types/table';
import { User } from 'types/user';

export enum StatusType {
  AVAILABLE = 'AVAILABLE',
  NOT_AVAILABLE = 'NOT_AVAILABLE',
}
export interface Availability {
  date: string;
  addOnPrice: number;
  status: string;
  base_price?: number;
  total_price?: number;
}

export interface UserCertificateItemResponse extends Identifiable {
  remarks: string;
  isPublic: boolean;
  isDownloadable: boolean;
  userId: string;
  fullName: string;
  companyName: string;
  assetName: string;
  createdAt: string;
  bookingNumber: string;
  id: string;
}

export interface BaseLogoItem {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  createdById: string;
  updatedById: string | null;
  name: string;
  logo: {
    basePath: string;
    fileName: string;
    publicUrl: string;
  };
  trainingId?: string;
}

export interface LogoItem extends BaseLogoItem {
  trainingId?: string;
  experienceId: string;
}

export const SchedulePathUrl: { [key: string]: string } = {
  product: APIS_ENDPOINTS.assetSchedule.product,
  experience: APIS_ENDPOINTS.assetSchedule.experience,
  training: APIS_ENDPOINTS.assetSchedule.training,
};

export const ScheduleDeletePathUrl: { [key: string]: string } = {
  product: APIS_ENDPOINTS.assetSchedule.delete.product,
  experience: APIS_ENDPOINTS.assetSchedule.delete.experience,
  training: APIS_ENDPOINTS.assetSchedule.delete.training,
};

export const ScheduledSlotPathUrl: { [key: string]: string } = {
  product: APIS_ENDPOINTS.assetSchedule.scheduledSlot.product,
  experience: APIS_ENDPOINTS.assetSchedule.scheduledSlot.experience,
  training: APIS_ENDPOINTS.assetSchedule.scheduledSlot.training,
};

export const DaySchedulePathUrl: { [key: string]: string } = {
  product: APIS_ENDPOINTS.assetSchedule.day.product,
  experience: APIS_ENDPOINTS.assetSchedule.day.experience,
  training: APIS_ENDPOINTS.assetSchedule.day.training,
};

export const ReferralAssetUrl: { [key: string]: string } = {
  product: APIS_ENDPOINTS.assetReferral.product,
  experience: APIS_ENDPOINTS.assetReferral.experience,
  training: APIS_ENDPOINTS.assetReferral.training,
};

export enum DayStatus {
  AVAILABLE = 'AVAILABLE',
  NOT_AVAILABLE = 'NOT_AVAILABLE',
}

export enum SlotDayStatus {
  AVAILABLE = 'AVAILABLE',
  NOT_AVAILABLE = 'NOT_AVAILABLE',
  SOLD_OUT = 'SOLD_OUT',
}

export const DayStatusOption = [
  { label: 'Available', value: DayStatus.AVAILABLE },
  { label: 'Not Available', value: DayStatus.NOT_AVAILABLE },
];

export type ScheduleDays = {
  id: string;
  date: Date;
  status: DayStatus;
};

export type SlotScheduleDays = {
  id: string;
  startDate: Date;
  isHistorical: boolean;
  endDate?: Date;
  status: SlotDayStatus;
};

export enum DateInputLabels {
  forRangeInput = 'Select The Range',
  forSingleInput = 'Select a Start Date',
}

export type ScheduleResponse = {
  startDate: Date;
  endDate: Date;
  days: ScheduleDays[];
};

export type SlotScheduleResp = {
  isMultiday: boolean;
  isRecurring: boolean;
  duration: number;
  startDate: Date;
  endDate: Date;
  schedule: SlotScheduleDays[];
};

export type ScheduleType = {
  startDate?: string | Date;
  endDate: string | Date;
};

export type SlotScheduleType = {
  isMultiday: boolean;
  isRecurring: boolean;
  duration?: number;
};

export type DayPriceOption = {
  id?: string;
  priceOptionId: string;
  price: number;
  name?: string;
  description?: string;
  isActive?: boolean;
};

export interface DayPriceOptionResp {
  id?: string;
  priceOptionId: string;
  price: number;
  name?: string;
  description?: string;
  isEnable?: boolean;
  isActive?: boolean;
  isDefault?: boolean;
}

export interface PriceOptionsDefault extends DayPriceOptionResp {
  isDefault?: boolean;
}

export type DateSchedule = {
  id?: string;
  date: string;
  status: DayStatus;
  bookingQuantity: number;
  priceOptions: DayPriceOption[];
};

export type DateScheduleReqBody = {
  id?: string;
  date?: string | Date;
  status?: DayStatus;
  priceOptions?: DayPriceOption[];
};

export type SlotScheduleReqBody = {
  id?: string;
  startTime?: string | Date;
  endTime?: string | Date;
  quantity?: number;
  status?: DayStatus;
  priceOptions?: DayPriceOption[];
};

export type ScheduleReq = {
  url: string;
  body: ScheduleType;
};

export type SlotScheduleReq = {
  url: string;
  body: SlotScheduleType;
};

export type SlotScheduleDateReq = {
  startDate?: Date | string;
  endDate?: Date | string;
  status: DayStatus;
};

export type CheckAvailaibilityBody = {
  assetType: AssestTypes;
  assetId: string;
  scheduleId: string;
  slotId: string;
  options: CheckoutPriceOption[];
};

export type CheckAvailabilityOptions = {
  priceOptionId: string;
  customPriceId?: string;
  quantity: number;
  customPrice: number;
  price: number;
  name: string;
};

export type CheckAvailaibilityResp = {
  name: string;
  primaryImageUrl: string;
  shortDescription: string;
  bookingAmount: number;
  startDate: string | Date;
  endDate: string | Date;
  startTime: string;
  subTotal: number;
  taxAmount: number;
  taxRate: number;
  totals: BookingTotal[];
  endTime: string | null;
  options: CheckAvailabilityOptions[];
  totalQuantity: number;
};

export type CheckoutPriceOption = {
  priceOptionId: string;
  customPriceId?: string;
  quantity: number;
};

export type SlotScheduleDateEditReq = {
  startDate?: Date | string;
  endDate?: Date | string;
  status?: DayStatus;
};

export type DayScheduleReq = {
  url: string;
  body: DateScheduleReqBody;
};

export enum SlotOptionManagementAction {
  UPDATE = 'edit',
  DELETE = 'deny',
  NONE = 'none',
}

export enum DaySlotManagementAction {
  UPDATE = 'edit',
  DISABLE = 'disable',
  ENABLE = 'ENABLE',
  DELETE = 'DELETE',
  NONE = 'none',
  VIEW_BOOKINGS = 'View_Bookings',
  VIEW_WAITLIST = 'View_Waitlist',
}

export interface ErrorMessageProps {
  index: number;
  errors: FieldErrors;
}

export interface DaySlotOptionResp {
  id: string;
  quantity: number;
  startTime: string | Date;
  endTime: string | Date;
  bookedQuantity: number;
  status: SlotDayStatus;
  isDefault: boolean;
  isAllDay: boolean;
  isWaitlisted: boolean;
}
export interface WaitlistResp {
  id: string;
  createdAt: string;
  email: string;
  userName: string;
}

export interface DaySlotScheduleResp {
  id: string;
  startDate: string;
  endDate: string;
  status: DayStatus;
  scheduledSlots: DaySlotOptionResp[];
}

export interface ScheduledSlotResp {
  id: string;
  startTime: string;
  endTime: string;
  quantity: number;
  bookingQuantity: 0;
  status: DayStatus;
  priceOptions?: DayPriceOptionResp[];
}

export interface SlotOptionDto {
  name: string;
  quantity: number;
  startTime: string | Date;
  endTime?: string | Date;
  isDefault: boolean;
  isAllDay: boolean;
}

export interface SlotOptionResp extends SlotOptionDto {
  id: string;
}

export const SlotOptionPathGetAndPost: { [key: string]: string } = {
  experience: APIS_ENDPOINTS.slot.experience,
  training: APIS_ENDPOINTS.slot.training,
};

export const SlotScheduleTypePath: { [key: string]: string } = {
  experience: APIS_ENDPOINTS.assetSchedule.slot.experience,
  training: APIS_ENDPOINTS.assetSchedule.slot.training,
};

export const SlotOptionPathEditAndDelete: { [key: string]: string } = {
  experience: APIS_ENDPOINTS.slot.withSlotId.experience,
  training: APIS_ENDPOINTS.slot.withSlotId.training,
};

export enum InventoryManagementAction {
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  NONE = 'NONE'
}

export interface InventoryItem {
  id: string;
  productId: string;
  productName: string;
  vendorId: string;
  vendorName: string;
  vendorEmail: string;
  identifier: string;
  availableFrom: Date;
  availableTo: Date;
  metadata?: Record<string, any>;
  status: VendorInventoryItemStatus;
  assignedMentorId: string;
  assignedMentor: User;
  bookings: InventoryItemBooking[];
}

export interface InventoryItemBooking {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  createdById: string;
  updatedById: string | null;
  inventoryItemId: string;
  startDate: Date;
  endDate: Date;
  bookingId: string | null;
}

export enum VendorInventoryItemStatus {
  AVAILABLE = 'AVAILABLE',
  UNAVAILABLE = 'UNAVAILABLE',
} 
