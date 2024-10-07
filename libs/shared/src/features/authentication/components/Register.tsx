import { Button, Col, Form, Modal, Row } from '@/React-Bootstrap';
import {
  COUNTRY_CODE,
  MIN_AGE_SIGNUP,
  VERIFY_EMAIL_CONTENT,
} from 'constants/static';
import {
  Dispatch,
  SetStateAction,
  memo,
  useCallback,
  useRef,
  useState,
} from 'react';

import { INPUT_HOVER_MESSAGE } from 'constants/message';
import Input from '@/elements/Input';
import Link from 'next/link';
import { ModalName } from '@/types';
import PhoneInput from '@/elements/phoneInput';
import ReCAPTCHA from 'react-google-recaptcha';
import { SIGNUP_VALIDATION_SCHEMA } from 'constants/validations';
import { Signup } from '../types';
import SocialLogin from './SocialLogin';
import { StaticImageData } from 'next/image';
import { VERIFIED_NORMAL } from '@/assets/images';
import { hasValidationRules } from 'lib/helper/functional';
import moment from 'moment';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useSignUpMutation } from '@/features/authentication/services/authApi';
import { yupResolver } from '@hookform/resolvers/yup';
import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import { useAppDispatch } from 'hooks/storeHook';
import { setModal } from '@/segments/modal.Slice';
interface RegisterProps {
  showModal(name: ModalName): void;
  setTitle: Dispatch<SetStateAction<string>>;
  setSubTitle: Dispatch<SetStateAction<string>>;
  setImagePath: Dispatch<SetStateAction<StaticImageData | string>>;
}

const Register = ({
  showModal,
  setImagePath,
  setSubTitle,
  setTitle,
}: RegisterProps) => {
  const [signUp, response] = useSignUpMutation();
  const recaptcha = useRef<ReCAPTCHA>(null);
  const [captchaError, setCaptchaError] = useState<boolean>(false);
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const handleSuccessCallback = useCallback(() => {
    if (recaptcha.current) {
      recaptcha.current.reset();
    }
    setTitle(VERIFY_EMAIL_CONTENT.TITLE);
    setSubTitle(VERIFY_EMAIL_CONTENT.DESCRIPTION);
    setImagePath(VERIFIED_NORMAL);
    showModal(ModalName.MESSAGE_MODAL);
  }, [VERIFY_EMAIL_CONTENT, VERIFIED_NORMAL, ModalName]);
  const { isLoading } = useResponse({
    response,
    ShowErrorToast: true,
    handleSuccessCallback: handleSuccessCallback,
    handleErrorCallback: () => {
      if (recaptcha.current) {
        recaptcha.current.reset();
      }
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(SIGNUP_VALIDATION_SCHEMA),
    shouldFocusError: true,
  });
  const handleOnNumberChange = (e: string) => {
    setPhoneNumber(e);
    setValue && setValue('contactNumber', e);
  };

  function onRecaptchaChange(token: string | null) {
    if (token) {
      setCaptchaError(false);
    }
  }
  const dispatch = useAppDispatch();
  const maxDate = moment().subtract(MIN_AGE_SIGNUP, 'years');
  const onSubmitHandler = handleSubmit((data) => {
    const captchaValue = recaptcha.current && recaptcha.current.getValue();
    if (!captchaValue) {
      setCaptchaError(true);
      return;
    } else {
      setCaptchaError(false);
    }
    const { contactNumber, ...rest } = data;
    if (contactNumber) {
      signUp({
        body: data as Signup,
        xRecaptchaToken: captchaValue,
      });
    } else {
      signUp({
        body: data as Signup,
        xRecaptchaToken: captchaValue,
      });
    }
  });
  const closeModal = useCallback(() => {
    dispatch(setModal(false));
  }, []);

  return (
    <>
      <Modal.Header closeButton>
        {/* <Modal.Title>Register</Modal.Title> */}
        <h3 className="modal-inner-title inter-font mt-0">Create an account</h3>
        <h3 className="sub-title">Start Sharing Today!</h3>
      </Modal.Header>
      <Modal.Body>
        <Form className="login-form" onSubmit={onSubmitHandler}>
          <Row>
            <Col md={6}>
              <Input
                label="First Name"
                name="firstName"
                placeholder="Enter your First Name"
                type="text"
                register={register}
                errors={errors}
                required={hasValidationRules(
                  'firstName',
                  SIGNUP_VALIDATION_SCHEMA,
                )}
              />
            </Col>
            <Col md={6}>
              <Input
                label="Last Name"
                name="lastName"
                placeholder="Enter your Last Name"
                type="text"
                register={register}
                errors={errors}
                required={hasValidationRules(
                  'lastName',
                  SIGNUP_VALIDATION_SCHEMA,
                )}
              />
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Input
                label="Email"
                name="email"
                placeholder="Enter your Email Address"
                type="text"
                register={register}
                errors={errors}
                required={hasValidationRules('email', SIGNUP_VALIDATION_SCHEMA)}
              />
            </Col>
            <Col md={6}>
              <PhoneInput
                label="Phone Number"
                name="contactNumber"
                placeholder="Phone Number"
                type="text"
                register={register}
                options={COUNTRY_CODE}
                errors={errors}
                required={hasValidationRules(
                  'contactNumber',
                  SIGNUP_VALIDATION_SCHEMA,
                )}
                value={phoneNumber}
                max={10}
                onChange={handleOnNumberChange}
              />
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Input
                type="date"
                name="dateOfBirth"
                label="DOB"
                errors={errors}
                register={register}
                isFutureDatesDisabled={true}
                required={hasValidationRules(
                  'dateOfBirth',
                  SIGNUP_VALIDATION_SCHEMA,
                )}
                maxDate={maxDate}
              />
            </Col>
            <Col md={6}>
              <Input
                label="Password"
                name="password"
                placeholder="Enter your Password"
                type="password"
                register={register}
                className="input-with-icon"
                errors={errors}
                hoverTitle={INPUT_HOVER_MESSAGE.PASSWORD_PATTERN}
                required={hasValidationRules(
                  'password',
                  SIGNUP_VALIDATION_SCHEMA,
                )}
              />
            </Col>
          </Row>
          <div className="remember-container">
            <div className="terms-container signUp">
              <span>By creating an account or logging in, you agree to </span>
              <Link
                href={APPLICATION_ENDPOINTS.TERMS_CONDITION}
                target="_blank"
                title="Terms of Service"
                className="terms"
                onClick={closeModal}
              >
                {' '}
                Terms & Conditions
              </Link>
              <> and </>
              <Link
                href={APPLICATION_ENDPOINTS.PRIVACY_POLICY}
                target="_blank"
                title="Privacy Policy"
                className="terms"
                onClick={closeModal}
              >
                {' '}
                Privacy Policy.
              </Link>
            </div>
          </div>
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
          <Button disabled={isLoading} variant="primary w-100" type="submit">
            Sign Up
          </Button>
        </Form>
        <div className="line-divider">
          <span>Or With</span>
        </div>
        <SocialLogin />
        <div className="signin-bottom">
          Already have an account?
          <Link
            href={'#'}
            onClick={(e) => {
              e.preventDefault();
              showModal(ModalName.SIGNIN_MODAL);
            }}
            title="Log In"
          >
            Log In
          </Link>
        </div>
      </Modal.Body>
    </>
  );
};

export default memo(Register);
