import { Dispatch, SetStateAction } from 'react';

import ForgotPasswordForm from '../ForgotPasswordForm';
import { Modal } from '@/React-Bootstrap';
import { ROLES } from '../../types';
import { StaticImageData } from '@/types';
import { memo } from 'react';

export type ForgotPasswordPopUpProps = {
  showModal(name: string): void;
  setTitle: Dispatch<SetStateAction<string>>;
  setSubTitle: Dispatch<SetStateAction<string>>;
  setImagePath: Dispatch<SetStateAction<StaticImageData | string>>;
  role?: ROLES;
};

const ForgotPasswordModal = ({
  showModal,
  setTitle,
  setSubTitle,
  setImagePath,
  role,
}: ForgotPasswordPopUpProps) => {
  return (
    <>
      <Modal.Header closeButton>
        <h3 className="modal-inner-title inter-font mt-0">Forgot Password</h3>
        <h3 className="sub-title">
          Enter your registered email below to receive password reset
          instruction
        </h3>
      </Modal.Header>
      <Modal.Body>
        <ForgotPasswordForm
          setImagePath={setImagePath}
          showModal={showModal}
          setTitle={setTitle}
          setSubTitle={setSubTitle}
          role={role}
        />
      </Modal.Body>
    </>
  );
};

export default memo(ForgotPasswordModal);
