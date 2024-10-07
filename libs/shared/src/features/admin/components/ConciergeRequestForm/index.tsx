'use client';

import { Button, Form } from '@/React-Bootstrap';
import { ButtonTexts, COUNTRY_CODE } from 'constants/static';
import {
  ConciergeMessages,
  ConciergeRequestWhatsappmessage,
  WhatsappLink,
} from '../../constant/static';
import { useCallback, useRef, useState } from 'react';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { CONCIERGE_REQUEST_FORM_VALIDATION } from 'constants/validations';
import ConfirmationModal from '@/components/ConfirmationModal';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Input from '@/elements/Input';
import PhoneInput from '@/elements/phoneInput';
import ReCAPTCHA from 'react-google-recaptcha';
import TextArea from '@/elements/TextArea';
import { WHATSAPP_SVG } from '@/assets/images';
import { hasValidationRules } from 'lib/helper/functional';
import { useCreateConciergesRequestMutation } from '@/service/adminApiServices/conciergeManagement';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { yupResolver } from '@hookform/resolvers/yup';

export default function ConciergeRequestForm() {
  const recaptcha = useRef<ReCAPTCHA>(null);
  const [captchaError, setCaptchaError] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CONCIERGE_REQUEST_FORM_VALIDATION),
    shouldFocusError: true,
  });
  const [phoneNumer, setPhoneNumber] = useState<string>('');
  const [show, setShow] = useState<boolean>(false);
  const [isPhoneVerified, setIsPhoneVerified] = useState<boolean>();
  const [verificationId, setVerificationId] = useState<string>('');
  const [createConciergeRequest, response] =
    useCreateConciergesRequestMutation();
  const handleOnNumberChange = useCallback((e: string) => {
    setPhoneNumber(e);
    setValue('contactNumber', e);
  }, []);

  const onSubmitHandler = handleSubmit((bodyData) => {
    const captchaValue = recaptcha.current && recaptcha.current.getValue();
    if (!captchaValue) {
      setCaptchaError(true);
      return;
    } else {
      setCaptchaError(false);
    }
    if (isPhoneVerified === undefined) {
      setIsPhoneVerified(false);
      return;
    }
    if (bodyData?.contactNumber) {
      createConciergeRequest({
        body: {
          ...bodyData,
          verificationId,
        },
        xRecaptchaToken: captchaValue,
      });
    }
  });
  const handleSuccessCallback = useCallback(() => {
    window.scrollTo(0, 0);
    if (recaptcha.current) {
      recaptcha.current.reset();
    }
    setPhoneNumber('');
    setIsPhoneVerified(undefined);
    reset();
    setShow(true);
    setShow(true);
  }, [reset, window]);

  const { data, isLoading } = useResponse({
    response: response,
    ShowErrorToast: true,
    handleSuccessCallback: handleSuccessCallback,
    handleErrorCallback: () => {
      if (recaptcha.current) {
        recaptcha.current.reset();
      }
    },
  });
  const handleClose = useCallback(() => {
    setShow(false);
    setVerificationId('');
  }, []);

  const handleRedirect = useCallback(() => {
    const finalWhatsAppLink =
      WhatsappLink +
      '&text=' +
      ConciergeRequestWhatsappmessage +
      ConciergeMessages.MODAL_MESSAGE.replace(
        'requestNumber',
        data?.requestNumber,
      );
    if (window) window.open(finalWhatsAppLink);
    setVerificationId('');
  }, [window, ConciergeRequestWhatsappmessage, data]);

  function onRecaptchaChange(token: string | null) {
    if (token) {
      setCaptchaError(false);
    }
  }

  return (
    <div className="help-right">
      <div className="tab-content">
        <Form onSubmit={onSubmitHandler} id={String(response.isSuccess)}>
          <Input
            label="Name"
            placeholder="Enter your name"
            type="text"
            name="name"
            register={register}
            errors={errors}
            required={hasValidationRules(
              'name',
              CONCIERGE_REQUEST_FORM_VALIDATION,
            )}
          />
          <Input
            label="Email"
            placeholder="Enter your Email"
            type="text"
            name="email"
            register={register}
            errors={errors}
            required={hasValidationRules(
              'email',
              CONCIERGE_REQUEST_FORM_VALIDATION,
            )}
          />
          <PhoneInput
            label="Phone Number"
            name="contactNumber"
            placeholder="Enter your Phone Number"
            type="text"
            disabled={isPhoneVerified}
            canVerify={isPhoneVerified ? true : false}
            isProfileUpdate={false}
            externalError={
              isPhoneVerified === false ? ConciergeMessages.VERIFY_PHONE : ''
            }
            phoneVerifyUrl={APIS_ENDPOINTS.kyc.PHONE_VERIFY}
            value={phoneNumer}
            register={register}
            options={COUNTRY_CODE}
            setVerificationId={setVerificationId}
            isOnlyForPhoneVerification={true}
            errors={errors}
            setVerified={setIsPhoneVerified}
            required={hasValidationRules(
              'contactNumber',
              CONCIERGE_REQUEST_FORM_VALIDATION,
            )}
            max={10}
            onChange={handleOnNumberChange}
          />
          <Input
            label="Subject"
            placeholder="Write your subject"
            type="text"
            name="subject"
            register={register}
            errors={errors}
            required={hasValidationRules(
              'subject',
              CONCIERGE_REQUEST_FORM_VALIDATION,
            )}
          />

          <TextArea
            label="Query"
            type="text"
            placeholder="Write your query"
            name="query"
            row={8}
            register={register}
            errors={errors}
            required={hasValidationRules(
              'query',
              CONCIERGE_REQUEST_FORM_VALIDATION,
            )}
          />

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
          <p className="sub-heading">
            NOTE:- For concierge requests, phone number verification is
            required.
          </p>
          <Button
            disabled={
              isLoading
                ? true
                : isPhoneVerified === undefined
                  ? false
                  : !isPhoneVerified
            }
            variant="primary"
            className="w-100"
            type="submit"
          >
            Send
          </Button>
          <ConfirmationModal
            className="user-info-modal big-modal"
            open={show}
            onNoClick={handleClose}
            onClose={handleClose}
            YesButtonText={ButtonTexts.SEND}
            onYes={handleRedirect}
            title={'Request Created'}
            content={ConciergeMessages.MODAL_MESSAGE.replace(
              'requestNumber',
              data?.requestNumber,
            )}
            ReactElement={
              <>
                <div className="whatsapp-icon">
                  <ImageWithPlaceholder
                    src={WHATSAPP_SVG}
                    alt="What's app"
                    width={24}
                    height={24}
                  />

                  <span>917428595354</span>
                </div>
                <TextArea
                  name={'whatsapp'}
                  label={'Message'}
                  type={''}
                  value={
                    ConciergeRequestWhatsappmessage +
                    ConciergeMessages.MODAL_MESSAGE.replace(
                      'requestNumber',
                      data?.requestNumber,
                    )
                  }
                  row={7}
                  disabled={true}
                  required={false}
                />
              </>
            }
          />
        </Form>
      </div>
    </div>
  );
}
