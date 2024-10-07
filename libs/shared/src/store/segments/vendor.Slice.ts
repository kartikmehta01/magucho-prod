'use client';

import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface InitVendorStatus {
  vendorStatus: string;
  isVendorApproved: boolean;
}

const initialState: InitVendorStatus = {
  vendorStatus: '',
  isVendorApproved: false,
};

export const VendorSlice = createSlice({
  name: 'vendorData',
  initialState,
  reducers: {
    setVendor: (state, action: PayloadAction<string>) => {
      state.vendorStatus = action.payload;
    },
    setVendorApproved: (state, action: PayloadAction<boolean>) => {
      state.isVendorApproved = action.payload;
    },
  },
});

export const { setVendor, setVendorApproved } = VendorSlice.actions;
export default VendorSlice.reducer;
