import { Button, Form } from '@/React-Bootstrap';
import { memo, useEffect } from 'react';
import { setVendor, setVendorApproved } from '@/segments/vendor.Slice';

import CheckBox from '@/elements/CheckBox';
import Input from '@/elements/Input';
import { LOGIN_VALIDATION_SCHEMA } from 'constants/validations';
import Link from 'next/link';
// import { LoginForm } from 'constants/types';
import { LoginForm } from '../types';
import { ModalName } from '@/types';
import { ROLES } from '@/features/authentication/types';
import { VENDOR_ENDPOINTS } from 'constants/endpoints';
import { hasValidationRules } from 'lib/helper/functional';
import { loginUser } from '@/segments/loggedInUser.Slice';
import { setAppCookies } from 'lib/helper/session.helper';
import { setTokenHeader } from '@/service/api';
import { useAppDispatch } from 'hooks/storeHook';
import { useForm } from 'react-hook-form';
import { useLoginMutation } from '@/features/authentication/services/authApi';
import useResponse from 'hooks/useResponse';
import { useRouter } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';

// import ReCAPTCHA from 'react-google-recaptcha';

type LogInFormType = {
  hide?(isRedirect?: boolean): void;
  goToPage?: boolean;
  showModal?(name: string): void;
  role?: ROLES;
};

function LogInForm({ hide, goToPage, showModal, role }: LogInFormType) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  // const recaptcha = useRef<ReCAPTCHA>(null);
  // const [captchaError, setCaptchaError] = useState<boolean>(false);

  const [login, response] = useLoginMutation();
  const { data } = useResponse({
    response,
    ShowErrorToast: true,
    ShowSuccessToast: false,
  });
  useEffect(() => {
    if (data) {
      setAppCookies('authOptions:refreshToken', data?.refreshToken);
      setTokenHeader('authOptions:token', data.accessToken);
      setAppCookies('requestId', data?.vendorRequest?.id);
      dispatch(loginUser());
      dispatch(setVendor(data?.vendorRequest?.status));
      dispatch(setVendorApproved(false));
      if (hide) {
        hide();
      } else if (goToPage) {
        router.push('/');
      }
    }
  }, [data]);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(LOGIN_VALIDATION_SCHEMA),
    shouldFocusError: true,
  });

  // function submitWithCaptcha(event: any) {
  //   event.preventDefault();
  //   const captchaValue = recaptcha.current && recaptcha.current.getValue();
  //   if (!captchaValue) {
  //     setCaptchaError(true);
  //   } else {
  //     setCaptchaError(false);
  //     onSubmitHandler();
  //     recaptcha.current.reset();
  //   }
  // }

  // function onRecaptchaChange(token: string | null) {
  //   if (token) {
  //     setCaptchaError(false);
  //   }
  // }

  useEffect(() => {
    setValue('role', role);
  }, [role]);
  const onSubmitHandler = handleSubmit((bodyData: LoginForm) => {
    // Check if the input is a phone number or email
    if (/^\d+$/.test(bodyData.email ?? '')) {
      // If it's only digits, treat it as a phone number
      bodyData.contactNumber = bodyData.email;
      bodyData.countryCode = '+91';
      delete bodyData.email;
    }
    // No need for the else case, as we're keeping the email field if it's not a phone number
    login(bodyData);
  });

  return (
    <Form className="login-form" onSubmit={onSubmitHandler}>
      <Form.Group className="form-group" controlId="email">
        <Input
          label="Phone Number or Email"
          name="email"
          placeholder="Enter your Phone Number or Email Address"
          type="text"
          register={register}
          errors={errors}
          required={hasValidationRules('email', LOGIN_VALIDATION_SCHEMA)}
        />
      </Form.Group>
      <Form.Group
        className={`form-group input-with-icon ${role ? 'icon-less-space' : ''}`}
        controlId="password"
      >
        <Input
          label="Password"
          name="password"
          placeholder="Please Enter your Password"
          type={'password'}
          register={register}
          errors={errors}
          required={hasValidationRules('password', LOGIN_VALIDATION_SCHEMA)}
        />
      </Form.Group>
      <div className="remember-container">
        <div className="terms-container">
          <div className="custom-checkbox small mt-2">
            <CheckBox
              id={`extendExpiry`}
              register={register}
              name={'extendExpiry'}
              label={`Stay signed in for a week`}
            />
          </div>
          {/* <span>Stay signed in for a week</span> */}
        </div>
        {role !== ROLES.admin && (
          <Link
            href={
              role === ROLES.vendor ? VENDOR_ENDPOINTS.FORGOT_PASSWORD : '#'
            }
            onClick={(e) => {
              if (!role) {
                e.preventDefault();
              }
              showModal && showModal(ModalName.FORGOT_PASSWORD);
            }}
            title="Forgot Password"
          >
            Forgot Password
          </Link>
        )}
      </div>

      {/* {process.env.NEXT_PUBLIC_APP_SITE_KEY && (
        <ReCAPTCHA
          ref={recaptcha}
          sitekey={process.env.NEXT_PUBLIC_APP_SITE_KEY}
          onChange={onRecaptchaChange}
        />
      )}
      {captchaError && <p className="text-danger mt-2">{'Fill Out Captcha'}</p>} */}

      <Button
        disabled={response?.isLoading ?? false}
        variant="primary w-100"
        type="submit"
      >
        {response?.isLoading ? 'Logging in...' : 'Login'}
      </Button>
    </Form>
  );
}

export default memo(LogInForm);
