'use client';

import { ModalName, StaticImageData } from '@/types';
import { memo, useCallback, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';

import ForgotPasswordModal from '@/features/authentication/components/modals/ForgotPassword';
import HeaderMenu from '@/Modals/Menu';
import Message from '@/Modals/Message';
import { ROLES } from '@/features/authentication/types';
import Register from '@/features/authentication/components/Register';
import ResetPasswordModal from '@/features/authentication/components/modals/ResetPassword';
import SignIn from '@/features/authentication/components/SignIn';
import { setModalName } from 'store/segments/modal.Slice';
import { useSearchParams } from 'next/navigation';

const ModalGroup = () => {
  const params = useSearchParams();
  const dispatch = useAppDispatch();
  const { isLoggedIn, user } = useAppSelector((state) => state.loggedInUser);
  const { modalName } = useAppSelector((state) => state.modalSlice);
  const [messageText, setMessageText] = useState<string>('');
  const [messageSubText, setSubMessageText] = useState<string>('');
  const [importImagePath, setImportImagePath] = useState<
    StaticImageData | string
  >('');

  const showModal = useCallback(
    (modalName: ModalName): void => {
      dispatch(setModalName(modalName));
    },
    [dispatch],
  );

  return (
    <>
      {modalName === ModalName.REGISTER_MODAL && (
        <Register
          showModal={showModal}
          setTitle={setMessageText}
          setSubTitle={setSubMessageText}
          setImagePath={setImportImagePath}
        />
      )}
      {modalName === ModalName.SIGNIN_MODAL && <SignIn showModal={showModal} />}
      {modalName === ModalName.FORGOT_PASSWORD && (
        <ForgotPasswordModal
          showModal={showModal}
          setTitle={setMessageText}
          setSubTitle={setSubMessageText}
          setImagePath={setImportImagePath}
        />
      )}
      {modalName === ModalName.MESSAGE_MODAL && (
        <Message
          subText={messageSubText}
          title={messageText}
          ImgPath={importImagePath}
        />
      )}
      {modalName === ModalName.RESET_PASSWORD && (
        <ResetPasswordModal
          token={params?.get('token') || ''}
          showModal={showModal}
          setTitle={setMessageText}
          setSubTitle={setSubMessageText}
          setImagePath={setImportImagePath}
          role={ROLES.user}
        />
      )}
      {modalName === ModalName.MENU_MODAL && (
        <HeaderMenu showModal={showModal} user={user} isLoggedIn={isLoggedIn} />
      )}
    </>
  );
};
export default memo(ModalGroup);
