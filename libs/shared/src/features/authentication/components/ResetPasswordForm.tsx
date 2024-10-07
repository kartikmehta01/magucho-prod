import { Button, Form } from '@/React-Bootstrap';
import { ButtonTexts, PASSWORD_CONTENT_MESSAGES } from 'constants/static';
import { Dispatch, SetStateAction } from 'react';
import { memo, useEffect } from 'react';

import { APPROVED } from '@/assets/images';
import { COMMON_APPLICATION_ENDPOINTS } from 'constants/endpoints';
import { INPUT_HOVER_MESSAGE } from 'constants/message';
import Input from '@/elements/Input';
import { ModalName } from '@/types';
import { REST_PASSWORD_CHANGE_CALL } from 'constants/validations';
import { ROLES } from '../types';
import { StaticImageData } from '@/types';
import { hasValidationRules } from 'lib/helper/functional';
import { logout } from 'store/segments/loggedInUser.Slice';
import { setModal } from '@/segments/modal.Slice';
import { showToast } from '@/toast';
import { useAddNewPasswordMutation } from '@/features/authentication/services/authApi';
import { useAppDispatch } from 'hooks/storeHook';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';

export type ResetPasswordPopUpProps = {
  token?: string | null;
  showModal?(name: string): void;
  setTitle?: Dispatch<SetStateAction<string>>;
  setSubTitle?: Dispatch<SetStateAction<string>>;
  setImagePath?: Dispatch<SetStateAction<StaticImageData | string>>;
  role: ROLES;
};

const ResetPasswordForm = ({
  setTitle,
  setSubTitle,
  token,
  setImagePath,
  showModal,
  role,
}: ResetPasswordPopUpProps) => {
  const [NewPassword, response] = useAddNewPasswordMutation();
  const dispatch = useAppDispatch();
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      showToast('Invalid Link', 'error');
    }
  }, [token]);

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
      }
    }
    if (response.isSuccess) {
      setTitle && setTitle(PASSWORD_CONTENT_MESSAGES.RESET_PASSWORD.TITLE);
      setSubTitle &&
        setSubTitle(PASSWORD_CONTENT_MESSAGES.RESET_PASSWORD.DESCRIPTION);
      setImagePath && setImagePath(APPROVED);
      if (!role || role === ROLES.user) {
        showModal && showModal(ModalName.MESSAGE_MODAL);
      } else {
        showModal && showModal(ModalName.SUCCESSFULL_RESET_PW_VENDOR_ADMIN);
      }
      dispatch(logout());
      setTimeout(() => {
        if (role === ROLES.user && showModal) {
          router.push(COMMON_APPLICATION_ENDPOINTS.DASHBOARD);
          showModal(ModalName.SIGNIN_MODAL);
        } else {
          dispatch(setModal(false));
          router.push(COMMON_APPLICATION_ENDPOINTS.LOGIN);
        }
      }, 1000);
    }
  }, [response]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(REST_PASSWORD_CHANGE_CALL),
    shouldFocusError: true,
  });

  const onSubmitHandler = handleSubmit((data) => {
    if (token) {
      NewPassword({
        token,
        password: data.password,
      });
    }
  });
  return (
    <Form className="login-form" onSubmit={onSubmitHandler}>
      <Input
        name="password"
        label={'New Password'}
        register={register}
        className="input-with-icon"
        type={'password'}
        hoverTitle={INPUT_HOVER_MESSAGE.PASSWORD_PATTERN}
        errors={errors}
        placeholder="Enter your New Password"
        required={hasValidationRules('password', REST_PASSWORD_CHANGE_CALL)}
      />
      <Input
        name="CNFpassword"
        label={'Re-Enter password'}
        className="input-with-icon"
        register={register}
        type={'password'}
        hoverTitle={INPUT_HOVER_MESSAGE.PASSWORD_PATTERN}
        errors={errors}
        placeholder="Re-Enter password"
        required={hasValidationRules('CNFpassword', REST_PASSWORD_CHANGE_CALL)}
      />
      <Button
        disabled={response?.isLoading}
        variant="primary w-100"
        type="submit"
      >
        {response?.isLoading
          ? ButtonTexts.UPDATING
          : ButtonTexts.RESET_PASSWORD}
      </Button>
    </Form>
  );
};

export default memo(ResetPasswordForm);
