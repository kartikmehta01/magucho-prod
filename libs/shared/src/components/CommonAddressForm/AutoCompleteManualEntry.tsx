'use client';

import { Button, Form, Modal } from '@/React-Bootstrap';
import { memo, useCallback, useEffect, useState } from 'react';

import CommonAddresForm from '.';
import { GoogleAddressType } from '@/elements/GoogleAddress';
import { LOCATION_MANUAL_ENTRY } from 'constants/validations';
import useCityState from 'hooks/useStateCities';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Icon from '../Icon';

interface IAutoCompleteManualEntryProps {
  addAddress: (val: GoogleAddressType) => void;
  address: GoogleAddressType | null;
  onMapButtonClick?: () => void;
}

const AutoCompleteManualEntry = ({
  addAddress,
  address,
  onMapButtonClick,
}: IAutoCompleteManualEntryProps) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(LOCATION_MANUAL_ENTRY),
    shouldFocusError: true,
  });

  const [showAddressModal, setShowAddressModal] = useState<boolean>(false);
  const { state, stateOptions, setState } = useCityState();
  const onShow = () => setShowAddressModal(true);
  const onHide = () => setShowAddressModal(false);

  const cityChnge = useCallback((value: string) => {
    setValue('city', value);
  }, []);

  const stateChange = useCallback((value: string) => {
    setValue('state', value);
    setState(value);
  }, []);
  const getBasicAddress = useCallback((address: GoogleAddressType | null) => {
    if (!address || !address.address) {
      return address?.address ?? '';
    }

    const splitAddress = address.address.split(',');
    const filteredAddress = splitAddress?.filter((item: string) => {
      const trimmedItem = item.trim();
      return !(
        trimmedItem === address.city ||
        trimmedItem === address.state ||
        trimmedItem === 'India'
      );
    });

    return filteredAddress.join(',');
  }, []);
  useEffect(() => {
    if (address) {
      cityChnge(address?.city ?? '');
      if (address?.state) setState(address?.state);
      setValue('state', address?.state ?? '');
      setValue('streetAddress', getBasicAddress(address));
      if (address?.long) setValue('long', Number(address.long));
      if (address?.lat) setValue('lat', Number(address?.lat));
    }
  }, [address]);
  const OnSubmitHandler = handleSubmit((body: any) => {
    addAddress({
      address: `${body.streetAddress}, ${body.city}, ${body.state}, India`,
      city: body.city,
      state: body.state,
      lat: body.lat ?? null,
      long: body.long ?? null,
    });
    onHide();
  });

  const handleAddManuallyClick = () => {
    if (onMapButtonClick) {
      onMapButtonClick();
    } else {
      onShow();
    }
  };

  return (
    <div className="manually-btn-container">
      <span
        onClick={handleAddManuallyClick}
        className="add-address-btn"
      >
        <Icon name="add" height={18} width={18} /> <span>Add Manually</span>
      </span>
      <Modal show={showAddressModal} onHide={onHide} centered>
        <Modal.Header className="no-bg" closeButton onHide={onHide}>
          Manually Add Address
        </Modal.Header>
        <Form onSubmit={OnSubmitHandler}>
          <Modal.Body>
            <CommonAddresForm
              register={register}
              errors={errors}
              stateOptions={stateOptions}
              cityChnge={cityChnge}
              stateChange={stateChange}
              state={state}
              city={address?.city ?? ''}
              hideName
              hidePincode
              hideLatlong={false}
            />
          </Modal.Body>
          <Modal.Footer>
            <Button onClick={OnSubmitHandler} className="modal-btn">
              Add
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default memo(AutoCompleteManualEntry);
