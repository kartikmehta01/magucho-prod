'use client';

import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { OptionsProps } from '@/elements/Select';

interface InitVendorStatus {
  businessIndustryOptions: OptionsProps[];
}

const initialState: InitVendorStatus = {
  businessIndustryOptions: [],
};

export const BusinessIndustrySlice = createSlice({
  name: 'BusinessIndustryData',
  initialState,
  reducers: {
    setBusinessIndustry: (state, action: PayloadAction<OptionsProps[]>) => {
      state.businessIndustryOptions = action.payload;
    },
    removeBusinessIndustry: (state) => {
      state.businessIndustryOptions = [];
    },
  },
});

export const { setBusinessIndustry, removeBusinessIndustry } =
  BusinessIndustrySlice.actions;
export default BusinessIndustrySlice.reducer;
