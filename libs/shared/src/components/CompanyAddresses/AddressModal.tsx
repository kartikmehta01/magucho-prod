import { Button, Modal } from '@/React-Bootstrap';
import { useCallback, useEffect } from 'react';
import {
  useCreateCompanyAddressMutation,
  useUpdateCompanyAddressMutation,
} from '@/service/vendorApiServices/companyAddress';

import { COMPANY_ADDRESS } from 'constants/validations';
import { Form } from '@/React-Bootstrap';
import { companyAddress } from '.';
import useCityState from 'hooks/useStateCities';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { findChangedProperties } from '@/features/vendor/constants';
import CommonAddresForm from '../CommonAddressForm';
import { ROLES } from '@/features/authentication/types';
import { UserAddressDto } from '../UserAddresses';
import useResponse from 'hooks/useResponse';

const AddressModal = ({
  show,
  setShow,
  item,
  companyId,
  setRefetch,
  setItem,
  role,
}: {
  show: boolean;
  setShow: (val: boolean) => void;
  companyId?: string;
  item?: companyAddress | null;
  setItem: (val: companyAddress | null) => void;
  setRefetch?: (val: boolean) => void;
  role?: ROLES;
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(COMPANY_ADDRESS),
    shouldFocusError: true,
  });
  const [updateAddress, responseUpdate] = useUpdateCompanyAddressMutation();
  const [createAddress, responseCreate] = useCreateCompanyAddressMutation();
  const { citiesOptions, state, stateOptions, setState, setCity, city } =
    useCityState();
  useResponse({
    response: responseUpdate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      setShow(false);
      handleClose();
      if (setRefetch) {
        setRefetch(true);
      }
    },
  });

  useResponse({
    response: responseCreate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      if (setRefetch) {
        setRefetch(true);
      }
    },
  });

  useEffect(() => {
    if (item) {
      setState(item.state);
      setValue('name', item.name);
      setValue('streetAddress', item.streetAddress);
      setValue('postalCode', item.postalCode);
      setValue('state', state);
      setValue('city', item.city);
      setCity(item.city);
    }
  }, [item]);

  useEffect(() => {
    setValue('state', state);
    if (item?.state === state) {
      setCity(item?.city ?? '');
    }
  }, [state]);

  const handleClose = useCallback(() => {
    setShow(false);
    setState('');
    setValue('name', '');
    setValue('streetAddress', '');
    setValue('postalCode', '');
    setCity('');
    reset();
    setItem(null);
  }, []);

  const handleSubmitHandler = handleSubmit((bodyData) => {
    if (item?.name && item?.city && companyId && item.id) {
      if (Object.keys(findChangedProperties(item, bodyData)).length === 0) {
        return handleClose();
      }
      const changes = findChangedProperties(item, bodyData);
      const newBodyData = {
        ...changes,
        country: 'India',
      };
      updateAddress({
        body: newBodyData as companyAddress,
        id: item?.id,
      });
    } else {
      createAddress({ ...bodyData, country: 'India' } as companyAddress);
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
    <Form onSubmit={handleSubmitHandler}>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            {!item?.city ? 'Add Alternate Address' : 'Update Address'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <CommonAddresForm
            cityChnge={cityChnge}
            stateChange={stateChange}
            stateOptions={stateOptions}
            state={state}
            city={city}
            errors={errors}
            register={register}
            item={item as UserAddressDto}
            role={role}
            setValue={setValue}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button className="modal-btn" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmitHandler}
            type="submit"
            className="modal-btn"
          >
            {item?.name ? 'Update' : 'Add'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Form>
  );
};

export default AddressModal;
