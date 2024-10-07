'use client';

import { LoggedInUser, User } from '@/types';
import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { AppDispatch } from '..';
import { LogoutHandler } from 'lib/helper/functional';
import { getCurrentUser } from '@/service/userAxios';

const initialState = {
  isLoggedIn: false,
  user: {},
} as LoggedInUser;

export const CurrentUser = createSlice({
  name: 'CurrentUser',
  initialState,
  reducers: {
    logout: () => {
      LogoutHandler();
      return initialState;
    },
    setCurrentUser: (state, action: PayloadAction<User>) => {
      state.isLoggedIn = true;
      state.user = action.payload;
    },
  },
});

export const loginUser = () => async (dispatch: AppDispatch) => {
  const response: any = await getCurrentUser();
  const currentData: User = response.data;
  dispatch(setCurrentUser(currentData));
};

export const { logout, setCurrentUser } = CurrentUser.actions;
export default CurrentUser.reducer;
