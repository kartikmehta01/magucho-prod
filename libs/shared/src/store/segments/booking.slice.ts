'use client';

import {
  BookingAssetInfo,
  BookingInfoType,
  BookingStoreType,
  IContactInfo,
  ResponseBooking,
  SlotPriceOptionType,
} from '@/features/Booking/types';
import {
  CheckAvailaibilityResp,
  DaySlotOptionResp,
  ScheduleDays,
  SlotScheduleDays,
} from '@/features/AssetDetails/types';
import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { PriceCount } from '@/features/Booking/components/BookingButton';

const initialState: BookingStoreType = {
  scheduling: [],
  refetchSchedule: false,
  showCalender: false,
  persistRazorpayOpenInstance: false,
};

export const BookingSlice = createSlice({
  name: 'BookingSlice',
  initialState,
  reducers: {
    removeBookingData: (state) => {
      state.currentBooking = undefined;
      state.scheduling = [];
      state.priceDetails = undefined;
      state.slotScheduling = undefined;
      state.slotPriceOptionSelected = undefined;
      state.selectedSlot = undefined;
      state.bookingInfo = undefined;
      state.contactInfo = undefined;
      state.persistRazorpayOpenInstance = false;
    },
    removeAssetInfo: (state) => {
      state.assetInfo = undefined;
    },
    setCurrentBooking: (state, action: PayloadAction<BookingInfoType>) => {
      state.currentBooking = action.payload;
    },
    setContactInfo: (state, action: PayloadAction<IContactInfo>) => {
      state.contactInfo = action.payload;
    },
    setBookingAsset: (state, action: PayloadAction<BookingAssetInfo>) => {
      state.assetInfo = action.payload;
    },
    setBookingInfo: (
      state,
      action: PayloadAction<ResponseBooking | undefined>,
    ) => {
      state.bookingInfo = action.payload;
    },
    setScheduling: (state, action: PayloadAction<ScheduleDays[]>) => {
      state.scheduling = action.payload;
    },
    setBookingPriceDetails: (
      state,
      action: PayloadAction<PriceCount[] | undefined>,
    ) => {
      state.priceDetails = action.payload;
    },
    setShowCalender: (state, action: PayloadAction<boolean>) => {
      state.showCalender = action.payload;
    },
    setPersistRazorpayOpenInstance: (state, action: PayloadAction<boolean>) => {
      state.persistRazorpayOpenInstance = action.payload;
    },
    setSlotScheduling: (
      state,
      action: PayloadAction<SlotScheduleDays | undefined>,
    ) => {
      state.slotScheduling = action.payload;
      state.selectedSlot = undefined;
      state.slotPriceOptionSelected = undefined;
      state.availabilityResponse = undefined;
    },
    setSelectedSlot: (
      state,
      action: PayloadAction<DaySlotOptionResp | undefined>,
    ) => {
      state.selectedSlot = action.payload;
      state.availabilityResponse = undefined;
    },
    setSlotPriceOptionSelected: (
      state,
      action: PayloadAction<SlotPriceOptionType | undefined>,
    ) => {
      state.slotPriceOptionSelected = action.payload;
      state.availabilityResponse = undefined;
    },
    setAvailaibilityResp: (
      state,
      action: PayloadAction<CheckAvailaibilityResp | undefined>,
    ) => {
      state.availabilityResponse = action.payload;
    },
    setRefetchSchedule: (state, action: PayloadAction<boolean>) => {
      state.refetchSchedule = action.payload;
    },
  },
});

export const {
  removeBookingData,
  removeAssetInfo,
  setCurrentBooking,
  setBookingAsset,
  setScheduling,
  setBookingPriceDetails,
  setBookingInfo,
  setShowCalender,
  setSlotScheduling,
  setSelectedSlot,
  setSlotPriceOptionSelected,
  setAvailaibilityResp,
  setRefetchSchedule,
  setContactInfo,
  setPersistRazorpayOpenInstance,
} = BookingSlice.actions;
export default BookingSlice.reducer;
