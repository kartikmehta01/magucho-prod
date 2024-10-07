'use client';

import { memo, useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useRouter, useSearchParams } from 'next/navigation';

import { APPROVED } from '@/assets/images';
import { COMMON_APPLICATION_ENDPOINTS } from 'constants/endpoints';
import Message from '@/Modals/Message';
import { ModalName } from '@/types';
import ModalWrapper from '@/Modals/index';
import { ROLES } from '@/features/authentication/types';
import ResetPasswordForm from './ResetPasswordForm';
import { setModalName } from 'store/segments/modal.Slice';

function ResetPassword({ role }: { role: ROLES }) {
  const params = useSearchParams();
  const { modalName } = useAppSelector((state) => state.modalSlice);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const showModal = useCallback(
    (modalName: ModalName): void => {
      dispatch(setModalName(modalName));
    },
    [dispatch],
  );
  useEffect(() => {
    const token = params.get('token');
    if (!token) {
      router.push(COMMON_APPLICATION_ENDPOINTS.DASHBOARD);
    }
  }, [router, params]);
  return (
    <>
      <div className="right-section">
        <div className="onboarding-container">
          <div className="top-section">
            <div className="content">
              <div className="title">Create New Password</div>
              <p className="sub-title">Please enter a valid Password</p>
            </div>
          </div>
          <div className="bottom-section">
            <ResetPasswordForm
              showModal={showModal}
              token={params.get('token')}
              role={role}
            />
          </div>
        </div>
      </div>
      {modalName === ModalName.SUCCESSFULL_RESET_PW_VENDOR_ADMIN && (
        <ModalWrapper>
          <Message
            subText="Please login again as your password changed!"
            title="Your password has been reset"
            ImgPath={APPROVED}
          />
        </ModalWrapper>
      )}
    </>
  );
}

export default memo(ResetPassword);
