'use client';

import { ModalName, ModalState } from '@/types';
import { PayloadAction, createSlice } from '@reduxjs/toolkit';

const initialState: ModalState = {
  showModal: false,
  modalName: ModalName.CHILDREN,
};

export const modalSlice = createSlice({
  name: 'modalToShow',
  initialState,
  reducers: {
    setModal: (state, action: PayloadAction<boolean | ModalName>) => {
      if (typeof action.payload === 'string') {
        state.showModal = true;
        state.modalName = action.payload;
      } else {
        state.showModal = action.payload;
        state.modalName = ModalName.CHILDREN;
      }
    },
    setModalName: (state, action: PayloadAction<ModalName>) => {
      state.showModal = true;
      state.modalName = action.payload;
    },
  },
});

export const { setModal, setModalName } = modalSlice.actions;
export default modalSlice.reducer;
