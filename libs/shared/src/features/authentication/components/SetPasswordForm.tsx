import { Button, Form } from '@/React-Bootstrap';

import { INPUT_HOVER_MESSAGE } from 'constants/message';
import Input from '@/elements/Input';
import { REST_PASSWORD_CHANGE_CALL } from '../../../constants/validations';
import { VENDOR_ENDPOINTS } from 'constants/endpoints';
import { hasValidationRules } from 'lib/helper/functional';
import { loginUser } from '@/segments/loggedInUser.Slice';
import { showToast } from '@/toast';
import { useAppDispatch } from 'hooks/storeHook';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useSetNewPasswordMutation } from '../services/authApi';
import { yupResolver } from '@hookform/resolvers/yup';

const SetPasswordForm = () => {
  const [setPassword, response] = useSetNewPasswordMutation();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(REST_PASSWORD_CHANGE_CALL),
    shouldFocusError: true,
  });
  const onSubmitHandler = handleSubmit((data) => {
    let newBodyData = {
      newPassword: data.password,
    };
    setPassword(newBodyData);
  });
  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
      }
    }
    if (response.isSuccess) {
      showToast(response?.data?.message, 'success');
      dispatch(loginUser());
      router.push(VENDOR_ENDPOINTS.PROFILEINFO + '?step=STEP1');
    }
  }, [response]);

  return (
    <Form className="login-form" onSubmit={onSubmitHandler}>
      <Input
        name="password"
        label={'New Password'}
        register={register}
        type={'password'}
        className="input-with-icon icon-less-space"
        hoverTitle={INPUT_HOVER_MESSAGE.PASSWORD_PATTERN}
        placeholder="Enter your New Password"
        errors={errors}
        required={hasValidationRules('password', REST_PASSWORD_CHANGE_CALL)}
      />
      <Input
        name="CNFpassword"
        label={'Re-Enter password'}
        className="input-with-icon icon-less-space"
        register={register}
        type={'password'}
        hoverTitle={INPUT_HOVER_MESSAGE.PASSWORD_PATTERN}
        placeholder="Re-Enter password"
        errors={errors}
        required={hasValidationRules('CNFpassword', REST_PASSWORD_CHANGE_CALL)}
      />
      <Button variant="primary w-100" type="submit">
        Re-set Password
      </Button>
    </Form>
  );
};

export default SetPasswordForm;
