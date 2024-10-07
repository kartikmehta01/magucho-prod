'use client';

import { PayloadAction, createSlice } from '@reduxjs/toolkit';

const initialState = {
  globalLoader: false,
  pageLoader: false,
};

export const LoadingSlice = createSlice({
  //explain
  name: 'LoadingSlice',
  initialState,
  reducers: {
    setGlobalLoader: (state, action: PayloadAction<boolean>) => {
      state.globalLoader = action.payload;
    },
    setPageLoader: (state, action: PayloadAction<boolean>) => {
      state.pageLoader = action.payload;
    },
  },
});

export const { setGlobalLoader, setPageLoader } = LoadingSlice.actions;
export default LoadingSlice.reducer;
