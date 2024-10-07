'use client';

import { Button, Form } from '@/React-Bootstrap';
import { EMAIL, PHONE } from '@/assets/images';
import { SUPPORT_EMAIL, SUPPORT_PHONE_NUMBER } from 'constants/config';
import { useCallback, useEffect, useRef, useState } from 'react';

import CustomImage from 'elements/ImageWithPlaceholder';
import Input from '@/elements/Input';
import Link from 'next/link';
import ReCAPTCHA from 'react-google-recaptcha';
import { SUPPORT_SCHEMA } from 'constants/validations';
import { SupportForm } from '@/types';
import TextArea from '@/elements/TextArea';
import { hasValidationRules } from 'lib/helper/functional';
import { showToast } from '@/toast';
import { useForm } from 'react-hook-form';
import { useSupportFormMutation } from '@/service/supportApi';
import { yupResolver } from '@hookform/resolvers/yup';

export default function ContactUsForm() {
  const [supportFormFun, response] = useSupportFormMutation();
  const recaptcha = useRef<ReCAPTCHA>(null);
  const [captchaError, setCaptchaError] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(SUPPORT_SCHEMA),
    shouldFocusError: true,
  });
  const onSubmitHandler = handleSubmit((bodyData: SupportForm) => {
    const captchaValue = recaptcha.current && recaptcha.current.getValue();
    if (!captchaValue) {
      setCaptchaError(true);
      return;
    } else {
      setCaptchaError(false);
    }
    supportFormFun({
      body: bodyData,
      xRecaptchaToken: captchaValue,
    });
  });
  const handleReset = useCallback(() => {
    reset({});
    setValue('query', '');
    setValue('email', '');
    setValue('subject', '');
    if (recaptcha.current) {
      recaptcha.current.reset();
    }
  }, [reset, setValue]);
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
      showToast(
        'We have got your request will get back to you shortly!',
        'success',
      );
      handleReset();
    }
  }, [response]);

  function onRecaptchaChange(token: string | null) {
    if (token) {
      setCaptchaError(false);
    }
  }

  return (
    <div className="help-right">
      <div className="tab-content">
        <h3 className="tab-heading">We’re here to help.</h3>
        <p className="sub-heading">
          Drop us a line—let’s chat and make awesome things happen together!
        </p>
        <div className="social-link">
          <div className="icon-with-text">
            <CustomImage src={PHONE} alt="Phone" width={36} height={36} />
            <Link
              href={`tel:${SUPPORT_PHONE_NUMBER}`}
              target="_blank"
              title="Call us"
            >
              {SUPPORT_PHONE_NUMBER}
            </Link>
          </div>
          <div className="icon-with-text">
            <CustomImage src={EMAIL} alt="Email" width={36} height={36} />
            <Link
              href={`mailto:${SUPPORT_EMAIL}`}
              target="_blank"
              title="Email us"
            >
              {SUPPORT_EMAIL}
            </Link>
          </div>
        </div>
        <Form onSubmit={onSubmitHandler}>
          <Form.Group className="form-group" controlId="email">
            <Input
              label="From"
              name="email"
              placeholder="Put your Email here!"
              type="text"
              register={register}
              errors={errors}
              required={hasValidationRules('email', SUPPORT_SCHEMA)}
            />
          </Form.Group>

          <Form.Group className="form-group more-margin" controlId="subject">
            <Input
              type="text"
              label="Subject"
              name="subject"
              placeholder="Write your Subject here!"
              register={register}
              errors={errors}
              required={hasValidationRules('subject', SUPPORT_SCHEMA)}
            />
          </Form.Group>
          <Form.Group className="form-group" controlId="query">
            <TextArea
              label="Message"
              type="text"
              placeholder="Write your Query Here!"
              name="query"
              row={8}
              register={register}
              errors={errors}
              required={hasValidationRules('query', SUPPORT_SCHEMA)}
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
          <Button variant="primary" className="w-100" type="submit">
            Send
          </Button>
        </Form>
      </div>
    </div>
  );
}
