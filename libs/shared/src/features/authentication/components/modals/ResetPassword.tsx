'use client';

import { Dispatch, SetStateAction } from 'react';

import { Modal } from '@/React-Bootstrap';
import { ROLES } from '../../types';
import ResetPasswordForm from '../ResetPasswordForm';
import { StaticImageData } from '@/types';
import { memo } from 'react';
import { COMMON_APPLICATION_ENDPOINTS } from '@/constants';
import { setModal } from '@/segments/modal.Slice';
import { useAppDispatch } from '@/hooks';
import { useRouter } from 'next/navigation';

export type ResetPasswordPopUpProps = {
  token?: string | null;
  showModal(name: string): void;
  setTitle: Dispatch<SetStateAction<string>>;
  setSubTitle: Dispatch<SetStateAction<string>>;
  setImagePath: Dispatch<SetStateAction<StaticImageData | string>>;
  role: ROLES;
};

const ResetPasswordModal = ({
  setTitle,
  setSubTitle,
  token,
  setImagePath,
  showModal,
  role,
}: ResetPasswordPopUpProps) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const onHide = () => {
    if (role === ROLES.user) {
      dispatch(setModal(false));
      router.push(COMMON_APPLICATION_ENDPOINTS.DASHBOARD);
    }
  };
  return (
    <>
      <Modal.Header onHide={onHide} closeButton>
        <Modal.Title>&nbsp;</Modal.Title>
        <h3 className="modal-inner-title inter-font">CREATE NEW PASSWORD</h3>
        <h3 className="sub-title">Please enter a valid Password</h3>
      </Modal.Header>
      <Modal.Body>
        <ResetPasswordForm
          setTitle={setTitle}
          setSubTitle={setSubTitle}
          token={token}
          setImagePath={setImagePath}
          showModal={showModal}
          role={role}
        />
      </Modal.Body>
    </>
  );
};

export default memo(ResetPasswordModal);
