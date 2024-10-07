'use client';

import { Button, Form } from '@/React-Bootstrap';
import { UPDATE_PASSWORD } from 'constants/validations';
import { PasswordUpdate as UpdatePasswordType } from '@/types';
import { showToast } from '@/toast';
import { useAppDispatch } from 'hooks/storeHook';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useUpdatePasswordMutation } from '@/service/userApi';
import { yupResolver } from '@hookform/resolvers/yup';
import { hasValidationRules } from 'lib/helper/functional';
import Input from '@/elements/Input';
import { setModal } from '@/segments/modal.Slice';
import { INPUT_HOVER_MESSAGE } from 'constants/message';

export default function UpdatePasswordForm({
  setShowModal,
}: {
  setShowModal: (value: boolean) => void;
}) {
  const [updatePassword, response] = useUpdatePasswordMutation();
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(UPDATE_PASSWORD),
    shouldFocusError: true,
  });
  const onSubmitHandler = handleSubmit((bodyData: UpdatePasswordType) => {
    updatePassword(bodyData);
  });

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
      }
    }
    if (response.isSuccess) {
      showToast('Password is successfully update!', 'success');
      reset();
      dispatch(setModal(false));
      setShowModal(true);
    }
  }, [response]);
  return (
    <>
      <div className="bottom-section">
        <Form className="login-form" onSubmit={onSubmitHandler}>
          <Form.Group
            className="form-group input-with-icon"
            controlId="password"
          >
            <Input
              name="oldPassword"
              placeholder="Enter Old Password"
              label={'Old Password'}
              register={register}
              type={'password'}
              errors={errors}
              required={hasValidationRules('oldPassword', UPDATE_PASSWORD)}
            />
          </Form.Group>
          <Input
            name="newPassword"
            label={'New Password'}
            placeholder="Enter New Password"
            className="input-with-icon mb-5"
            register={register}
            type={'password'}
            hoverTitle={INPUT_HOVER_MESSAGE.PASSWORD_PATTERN}
            errors={errors}
            required={hasValidationRules('newPassword', UPDATE_PASSWORD)}
          />
          <Button
            disabled={response?.isLoading ? true : false}
            variant="primary w-100"
            type="submit"
          >
            {response?.isLoading ? 'Updating...' : 'Update'}
          </Button>
        </Form>
      </div>
    </>
  );
}
