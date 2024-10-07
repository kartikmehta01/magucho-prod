'use client';

import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { LocationWithAddress } from '@/types';

interface LocationSlice {
  selectedServiceLocation: string | null;
  serviceLocations?: LocationWithAddress[];
}

const initialState: LocationSlice = {
  selectedServiceLocation: null,
};

export const locationSlice = createSlice({
  //explain
  name: 'LoadingSlice',
  initialState,
  reducers: {
    resetSelectedLocation: (state) => {
      state.selectedServiceLocation = null;
    },
    setSelectedServiceLocation: (state, action: PayloadAction<string>) => {
      state.selectedServiceLocation = action.payload;
    },
    setServiceLocations: (
      state,
      action: PayloadAction<LocationWithAddress[]>,
    ) => {
      state.serviceLocations = action.payload;
    },
  },
});

export const {
  resetSelectedLocation,
  setSelectedServiceLocation,
  setServiceLocations,
} = locationSlice.actions;
export default locationSlice.reducer;
