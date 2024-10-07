'use client';

import { getClassName } from 'lib/helper/modal';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';

import { Modal } from '@/React-Bootstrap';
import { memo } from 'react';
import { setModal } from '@/segments/modal.Slice';

function Modals({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const { showModal, modalName } = useAppSelector((state) => state.modalSlice);
  return (
    <Modal
      show={showModal}
      onHide={() => dispatch(setModal(false))}
      centered
      className={getClassName(modalName)}
    >
      {children}
    </Modal>
  );
}

export default memo(Modals);
