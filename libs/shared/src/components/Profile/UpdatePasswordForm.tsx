'use client';

import { Button, Form } from '@/React-Bootstrap';

import { INPUT_HOVER_MESSAGE } from 'constants/message';
import Input from '@/elements/Input';
import { UPDATE_PASSWORD } from 'constants/validations';
import { PasswordUpdate as UpdatePasswordType } from '@/types';
import { loginUser } from '@/segments/loggedInUser.Slice';
import { useAppDispatch } from 'hooks/storeHook';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useUpdatePasswordMutation } from '@/service/userApi';
import { yupResolver } from '@hookform/resolvers/yup';

export default function UpdatePassword() {
  const [updatePassword, response] = useUpdatePasswordMutation();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(UPDATE_PASSWORD),
    shouldFocusError: true,
  });

  const onSubmitHandler = handleSubmit((bodyData: UpdatePasswordType) => {
    updatePassword(bodyData);
  });
  const dispatch = useAppDispatch();
  useResponse({
    response: response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      dispatch(loginUser());
      reset({});
      setValue('oldPassword', '');
      setValue('newPassword', '');
    },
  });

  return (
    <Form className="login-form" onSubmit={onSubmitHandler}>
      <Input
        name="oldPassword"
        errors={errors}
        label={'Old Password'}
        className="input-with-icon"
        type={'password'}
        register={register}
        required={false}
      />
      <Input
        name="newPassword"
        errors={errors}
        className="input-with-icon"
        hoverTitle={INPUT_HOVER_MESSAGE.PASSWORD_PATTERN}
        label={'New Password'}
        type={'password'}
        register={register}
        required={false}
      />
      <div className="user-profile-footer-btn">
        <Button variant="link" type={'submit'} className="edit-btn">
          Update Password
        </Button>
      </div>
    </Form>
  );
}
