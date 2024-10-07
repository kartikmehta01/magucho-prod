import { Button, Form } from '@/React-Bootstrap';
import { Dispatch, SetStateAction } from 'react';
import { memo, useEffect, useRef, useState } from 'react';

import { APPROVED } from '@/assets/images';
import { COMMON_APPLICATION_ENDPOINTS } from 'constants/endpoints';
import Input from '@/elements/Input';
import Link from 'next/link';
import { ModalName } from '@/types';
import { PASSWORD_CONTENT_MESSAGES } from 'constants/static';
import { REST_PASSWORD } from 'constants/validations';
import { ROLES } from '../types';
import ReCAPTCHA from 'react-google-recaptcha';
import { StaticImageData } from '@/types';
import { hasValidationRules } from 'lib/helper/functional';
import { showToast } from '@/toast';
import { useForm } from 'react-hook-form';
import { useRestPasswordMutation } from '@/features/authentication/services/authApi';
import { useRouter } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';

export type ForgotPasswordPopUpProps = {
  showModal?(name: string): void;
  setTitle?: Dispatch<SetStateAction<string>>;
  setSubTitle?: Dispatch<SetStateAction<string>>;
  setImagePath?: Dispatch<SetStateAction<StaticImageData | string>>;
  role?: ROLES;
};

function ForgotPasswordForm({
  showModal,
  setTitle,
  setSubTitle,
  setImagePath,
  role,
}: ForgotPasswordPopUpProps) {
  const [restPassword, response] = useRestPasswordMutation();
  const recaptcha = useRef<ReCAPTCHA>(null);
  const [captchaError, setCaptchaError] = useState<boolean>(false);
  const router = useRouter();

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
        if (recaptcha.current) {
          recaptcha.current.reset();
        }
      }
    }
    if (response.isSuccess) {
      setTitle && setTitle(PASSWORD_CONTENT_MESSAGES.FORGORT_PASSWORD.TITLE);
      setSubTitle &&
        setSubTitle(PASSWORD_CONTENT_MESSAGES.FORGORT_PASSWORD.DESCRIPTION);
      setImagePath && setImagePath(APPROVED);
      if (recaptcha.current) {
        recaptcha.current.reset();
      }
      if (!role || role === ROLES.user) {
        showModal && showModal(ModalName.MESSAGE_MODAL);
      } else {
        showModal && showModal(ModalName.FORGOT_PW_VENDOR_ADMIN);
      }
    }
  }, [response]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(REST_PASSWORD),
    shouldFocusError: true,
  });

  useEffect(() => {
    setValue('role', role);
  }, [role]);
  const onSubmitHandler = handleSubmit((data) => {
    const captchaValue = recaptcha.current && recaptcha.current.getValue();
    if (!captchaValue) {
      setCaptchaError(true);
      return;
    } else {
      setCaptchaError(false);
    }
    restPassword({
      body: data,
      xRecaptchaToken: captchaValue,
    });
  });

  function onRecaptchaChange(token: string | null) {
    if (token) {
      setCaptchaError(false);
    }
  }

  return (
    <>
      <Form className="login-form forgot-form" onSubmit={onSubmitHandler}>
        <Form.Group className="form-group" controlId="email">
          <Input
            name="email"
            label={'Email'}
            register={register}
            type="text"
            errors={errors}
            placeholder="Enter your Email Address"
            required={hasValidationRules('email', REST_PASSWORD)}
          />
        </Form.Group>
        <div className="captcha-section">
          {process.env.NEXT_PUBLIC_APP_SITE_KEY && (
            <ReCAPTCHA
              ref={recaptcha}
              sitekey={process.env.NEXT_PUBLIC_APP_SITE_KEY}
              onChange={onRecaptchaChange}
            />
          )}
          {captchaError && (
            <p className="text-danger mt-2">{'Fill Out Captcha'}</p>
          )}
        </div>
        <Button variant="primary w-100" type="submit">
          Send
        </Button>
      </Form>
      <div className="signin-bottom">
        You remember your password?
        <Link
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (showModal && (!role || role === ROLES.user)) {
              showModal(ModalName.SIGNIN_MODAL);
            } else {
              router.push(COMMON_APPLICATION_ENDPOINTS.LOGIN);
            }
          }}
          title="Log In"
        >
          Log In
        </Link>
      </div>
    </>
  );
}

export default memo(ForgotPasswordForm);
