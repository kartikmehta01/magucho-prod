'use client';

import { Button, Form } from '@/React-Bootstrap';

import { INPUT_HOVER_MESSAGE } from 'constants/message';
import Input from '@/elements/Input';
import { SET_PASSWORD } from 'constants/validations';
import { loginUser } from '@/segments/loggedInUser.Slice';
import { useAppDispatch } from 'hooks/storeHook';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useSetPasswordMutation } from '@/service/userApi';
import { yupResolver } from '@hookform/resolvers/yup';

export default function SetPasswordForm() {
  const [setPassword, response] = useSetPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(SET_PASSWORD),
    shouldFocusError: true,
  });
  const onSubmitHandler = handleSubmit((bodyData: { newPassword: string }) => {
    setPassword(bodyData);
  });
  const dispatch = useAppDispatch();
  useResponse({
    response: response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      dispatch(loginUser());
    },
  });

  return (
    <Form className="login-form" onSubmit={onSubmitHandler}>
      <Input
        label="password"
        name="newPassword"
        className="input-with-icon"
        hoverTitle={INPUT_HOVER_MESSAGE.PASSWORD_PATTERN}
        errors={errors}
        type={'password'}
        register={register}
        required={false}
      />
      <div className="user-profile-footer-btn">
        <Button variant="link" type={'submit'} className="edit-btn">
          Set Password
        </Button>
      </div>
    </Form>
  );
}
