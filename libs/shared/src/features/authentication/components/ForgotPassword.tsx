'use client';

import { memo, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';

import { APPROVED } from '@/assets/images';
import ForgotPasswordForm from '@/features/authentication/components/ForgotPasswordForm';
import Message from '@/Modals/Message';
import { ModalName } from '@/types';
import ModalWrapper from '@/Modals/index';
import { ROLES } from '@/features/authentication/types';
import { setModalName } from 'store/segments/modal.Slice';

const ForgotPassword = ({ role }: { role: ROLES }) => {
  const { modalName } = useAppSelector((state) => state.modalSlice);
  const dispatch = useAppDispatch();
  const showModal = useCallback(
    (modalName: ModalName): void => {
      dispatch(setModalName(modalName));
    },
    [dispatch],
  );
  return (
    <>
      <div className="right-section">
        <div className="onboarding-container">
          <div className="top-section">
            <div className="content">
              <div className="title">Forgot Password?</div>
              <p className="sub-title">
                Enter your registered email below to receive password reset
                instruction
              </p>
            </div>
          </div>
          <div className="bottom-section page-bottom-section">
            <ForgotPasswordForm role={role} showModal={showModal} />
          </div>
        </div>
      </div>
      {modalName === ModalName.FORGOT_PW_VENDOR_ADMIN && (
        <ModalWrapper>
          <Message
            subText="Did not receive the email? check you spam filter or resend"
            title="We have sent a password recover instructions to your email"
            ImgPath={APPROVED}
          />
        </ModalWrapper>
      )}
    </>
  );
};

export default memo(ForgotPassword);
