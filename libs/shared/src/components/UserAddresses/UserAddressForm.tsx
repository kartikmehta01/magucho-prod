import { Button, Card, Form } from '@/React-Bootstrap';
import { RefObject, useCallback, useEffect } from 'react';
import {
  useCreateUserAddressMutation,
  useUpdateUserAddressMutation,
} from '@/service/userAddressApi';

import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import CommonAddresForm from '../CommonAddressForm';
import { ROLES } from '@/features/authentication/types';
import { USER_ADDRESS } from 'constants/validations';
import { UserAddressDto } from '.';
import { getObjectDifference } from '../Profile/constants/static';
import { removeEmptyKeys } from '@/features/rating/constant/static';
import useCityState from 'hooks/useStateCities';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useRouter } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';

export default function UserAddressForm({
  showCard,
  item,
  formRef,
  setItem,
  role,
  onCancel,
  isBooking,
  addressId,
}: {
  showCard: boolean;
  formRef?: RefObject<HTMLDivElement>;
  item?: UserAddressDto | null;
  setItem: (val: UserAddressDto | null) => void;
  onCancel: () => void;
  role?: ROLES;
  isBooking?: string;
  addressId: string | null;
}) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(USER_ADDRESS),
    shouldFocusError: true,
  });
  const [updateUserAddress, responseUpdate] = useUpdateUserAddressMutation();
  const [createUserAddress, responseCreate] = useCreateUserAddressMutation();
  const { state, stateOptions, setState, setCity, city } = useCityState();
  const handleScuccessCallBack = useCallback(() => {
    if (isBooking === 'true') {
      let url = APPLICATION_ENDPOINTS.CONFIRM_PAY;
      if (addressId) {
        url = `${APPLICATION_ENDPOINTS.CONFIRM_PAY}?addressId=${addressId}`;
      }
      router.push(url);
    }
  }, [isBooking, addressId]);

  useResponse({
    response: responseUpdate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      handleClose();
      handleScuccessCallBack();
    },
  });

  useResponse({
    response: responseCreate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleScuccessCallBack,
  });

  const clearForm = () => {
    reset();
    setState('');
    setValue('name', '');
    setValue('streetAddress', '');
    setValue('postalCode', '');
    setValue('state', '');
    setValue('city', '');
    setCity('');
    clearErrors();
  };

  useEffect(() => {
    if (item) {
      clearErrors();
      setState(item.state);
      setValue('name', item.name);
      setValue('streetAddress', item.streetAddress);
      item.locality && setValue('locality', item.locality);
      item.landmark && setValue('landmark', item.landmark);
      setValue('postalCode', item.postalCode);
      setValue('state', state);
      setValue('city', item.city);
      setCity(item.city);
    } else {
      clearForm();
    }
  }, [item]);

  useEffect(() => {
    setValue('state', state);
    if (item?.state === state) {
      setCity(item?.city ?? '');
    }
  }, [state]);

  const handleClose = useCallback(() => {
    setState('');
    setValue('name', '');
    setValue('streetAddress', '');
    setValue('postalCode', '');
    setCity('');
    reset();
    setItem(null);
    onCancel();
  }, []);

  const handleSubmitHandler = handleSubmit((bodyData) => {
    bodyData = removeEmptyKeys(bodyData, true);
    if (item?.name && item?.city && item.id) {
      if (Object.keys(getObjectDifference(item, bodyData)).length === 0) {
        return handleClose();
      }
      const changes = getObjectDifference(item, bodyData);
      const newBodyData = {
        ...changes,
        country: 'India',
      };
      updateUserAddress({
        body: newBodyData as UserAddressDto,
        id: item?.id,
      });
    } else {
      createUserAddress({ ...bodyData, country: 'India' } as UserAddressDto);
    }
    handleClose();
  });

  const cityChnge = useCallback((value: string) => {
    setValue('city', value);
    setCity(value);
  }, []);

  const stateChange = useCallback((value: string) => {
    setState(value);
    setValue('state', value);
    setCity('');
    setValue('city', '');
  }, []);

  return (
    <div ref={formRef}>
      {showCard && (
        <Card className="w-full">
          <Card.Title>
            {item ? 'Edit Address' : 'Create New Address'}
          </Card.Title>
          <Form>
            <CommonAddresForm
              cityChnge={cityChnge}
              stateChange={stateChange}
              stateOptions={stateOptions}
              state={state}
              city={city}
              errors={errors}
              register={register}
              item={item}
              role={role}
              setValue={setValue}
            />
          </Form>
          <div className="user-profile-footer-btn">
            <Button
              variant="link"
              className="edit-btn me-2"
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button
              variant="link"
              className="edit-btn"
              onClick={() => {
                handleSubmitHandler();
              }}
            >
              Save
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
