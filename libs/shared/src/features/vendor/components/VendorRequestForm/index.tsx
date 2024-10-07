'use client';

import { Button, Form } from '@/React-Bootstrap';
import { useEffect, useRef, useState } from 'react';

import BusinessIndustry from '@/features/admin/components/businessIndustry';
import { ButtonTexts, COUNTRY_CODE } from 'constants/static';
import Input from '@/elements/Input';
import PhoneInput from '@/elements/phoneInput';
import RadioOptions from '@/elements/RadioOptions';
import ReCAPTCHA from 'react-google-recaptcha';
import { TYPE_OF_ORGANISATION } from 'constants/dummyData';
import TextArea from '@/elements/TextArea';
import { VENDOR_ON_BOARDING } from 'constants/validations';
import { VendorOnboardingForm } from '@/features/vendor/types';
import { findTruthy, hasValidationRules } from 'lib/helper/functional';
import { showToast } from '@/toast';
import { useForm } from 'react-hook-form';
import { useOnboardingMutation } from '@/service/vendorApi';
import { yupResolver } from '@hookform/resolvers/yup';

export default function VendorRequestForm() {
  const [onboarding, response] = useOnboardingMutation();
  const recaptcha = useRef<ReCAPTCHA>(null);
  const [captchaError, setCaptchaError] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(VENDOR_ON_BOARDING),
    shouldFocusError: true,
  });
  const [phoneNumber, setPhoneNumber] = useState<string>('');

  const handleOnNumberChange = async (e: string) => {
    setPhoneNumber(e);
    setValue('contactNumber', e);
    await trigger('contactNumber');
  };

  const onSubmitHandler = handleSubmit((bodyData) => {
    const captchaValue = recaptcha.current && recaptcha.current.getValue();
    if (!captchaValue) {
      setCaptchaError(true);
      return;
    } else {
      setCaptchaError(false);
      recaptcha.current.reset();
    }
    const { contactNumber, ...rest } = bodyData;
    if (contactNumber) {
      onboarding({
        body: findTruthy(bodyData) as VendorOnboardingForm,
        xRecaptchaToken: captchaValue,
      });
    } else {
      onboarding({
        body: findTruthy(rest) as VendorOnboardingForm,
        xRecaptchaToken: captchaValue,
      });
    }
  });

  function onRecaptchaChange(token: string | null) {
    if (token) {
      setCaptchaError(false);
    }
  }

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
      window.scrollTo(0, 0);
      setPhoneNumber('');
      reset();
      showToast(
        'We have got your request will get back to you shortly!',
        'success',
      );
    }
  }, [response]);
  return (
    <div className="help-right">
      <div className="tab-content">
        <Form onSubmit={onSubmitHandler} id={String(response.isSuccess)}>
          <RadioOptions
            disabled={false}
            label="Type of Organization"
            options={TYPE_OF_ORGANISATION}
            name="organizationType"
            register={register}
            errors={errors}
            required={hasValidationRules(
              'organizationType',
              VENDOR_ON_BOARDING,
            )}
          />
          <Input
            label="Buisness Name"
            placeholder="Put your buisness name here!"
            type="text"
            name="name"
            register={register}
            errors={errors}
            required={hasValidationRules('name', VENDOR_ON_BOARDING)}
          />
          <Input
            label="Buisness email"
            placeholder="Put your buisness Email here!"
            type="text"
            name="email"
            register={register}
            errors={errors}
            required={hasValidationRules('email', VENDOR_ON_BOARDING)}
          />
          <PhoneInput
            label="Phone Number"
            name="contactNumber"
            placeholder="Phone Number"
            type="text"
            register={register}
            options={COUNTRY_CODE}
            errors={errors}
            required={hasValidationRules('contactNumber', VENDOR_ON_BOARDING)}
            value={phoneNumber}
            max={10}
            onChange={handleOnNumberChange}
          />
          <Input
            label="Website"
            placeholder="Put your website link here!"
            type="text"
            name="website"
            register={register}
            errors={errors}
            required={false}
          />
          <BusinessIndustry
            label="Type of business"
            name="businessIndustry"
            register={register}
            errors={errors}
            required={hasValidationRules(
              'businessIndustry',
              VENDOR_ON_BOARDING,
            )}
          />
          <TextArea
            label="Message"
            type="text"
            placeholder="Tell us about your business"
            name="description"
            row={8}
            register={register}
            errors={errors}
            required={hasValidationRules('description', VENDOR_ON_BOARDING)}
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
          <Button
            disabled={response?.isLoading}
            variant="primary"
            className="w-100"
            type="submit"
          >
            {response.isLoading ? ButtonTexts.SENDING : ButtonTexts.SEND}
          </Button>
        </Form>
      </div>
    </div>
  );
}
