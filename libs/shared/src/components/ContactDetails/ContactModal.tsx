import { Button, Modal } from '@/React-Bootstrap';
import { useCallback, useEffect, useState } from 'react';
import { CONTACT_DETAILS } from 'constants/validations';
import { Form } from '@/React-Bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { ContactDetailsItem } from '.';
import Input from '@/elements/Input';
import PhoneInput from '@/elements/phoneInput';
import { ButtonTexts, COUNTRY_CODE } from 'constants/static';
import { hasValidationRules } from 'lib/helper/functional';
import {
  useCreateCompanyContactMutation,
  useUpdateCompanyContactMutation,
} from '@/service/vendorApiServices/companyContacts';
import { findChangedProperties } from '@/features/vendor/constants';
import useResponse from 'hooks/useResponse';

const ContactModal = ({
  show,
  setShow,
  item,
  setRefetch,
  setItem,
}: {
  show: boolean;
  setShow: (val: boolean) => void;
  companyId?: string;
  item?: ContactDetailsItem | null;
  setItem: (val: ContactDetailsItem | null) => void;
  setRefetch?: (val: boolean) => void;
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CONTACT_DETAILS),
    shouldFocusError: true,
  });
  const [updateContact, responseUpdate] = useUpdateCompanyContactMutation();
  const [createContact, responseCreate] = useCreateCompanyContactMutation();
  const [phoneNumber, setPhoneNumber] = useState<string>('');

  const handleOnNumberChange = (e: string) => {
    setPhoneNumber(e);
    setValue && setValue('contactNumber', e);
  };

  useEffect(() => {
    if (item) {
      setValue('name', item.name);
      setValue('email', item.email);
      setValue('contactNumber', item.contactNumber);
      setValue('countryCode', item.countryCode);
    }
  }, [item]);
  const handleSuccessCallBack = useCallback(() => {
    if (setRefetch) {
      setRefetch(true);
    }
    setShow(false);
    handleClose();
  }, []);
  const { isLoading: isLoadingUpdate } = useResponse({
    response: responseUpdate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallBack,
  });

  const handleClose = useCallback(() => {
    setShow(false);
    setValue('name', '');
    setValue('email', '');
    setValue('contactNumber', '');
    reset();
    setItem(null);
  }, []);

  const handleSubmitHandler = handleSubmit((bodyData) => {
    if (item) {
      const newData = findChangedProperties(item, bodyData);
      if (Object.keys(newData).length) {
        updateContact({
          id: item?.id as string,
          body: newData as ContactDetailsItem,
        });
      } else {
        handleClose();
      }
    } else {
      createContact(bodyData);
    }
  });
  const handleSuccessCreateCallBack = useCallback(() => {
    if (setRefetch) {
      setRefetch(true);
    }
    handleClose();
  }, []);
  const { isLoading } = useResponse({
    response: responseCreate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCreateCallBack,
  });

  return (
    <Form onSubmit={handleSubmitHandler}>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            {!item?.contactNumber ? 'Add Alternate Contact' : 'Update Contact'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Input
            label={'Contact Type'}
            placeholder="Contact Type"
            name={'name'}
            type={'text'}
            errors={errors}
            required={hasValidationRules('name', CONTACT_DETAILS)}
            register={register}
          />
          <Input
            label={'Email'}
            name={'email'}
            type={'text'}
            errors={errors}
            placeholder="Enter the Email"
            required={hasValidationRules('email', CONTACT_DETAILS)}
            register={register}
          />
          <PhoneInput
            options={COUNTRY_CODE}
            name={'contactNumber'}
            label={'Contact Number'}
            type={'text'}
            errors={errors}
            placeholder={'Enter Contact Number'}
            required={hasValidationRules('contactNumber', CONTACT_DETAILS)}
            register={register}
            value={phoneNumber}
            min={10}
            max={10}
            onChange={handleOnNumberChange}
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
            disabled={isLoading || isLoadingUpdate}
          >
            {isLoadingUpdate
              ? ButtonTexts.UPDATING
              : isLoading
                ? ButtonTexts.ADDING
                : item?.name
                  ? ButtonTexts.UPDATE
                  : ButtonTexts.ADD}
          </Button>
        </Modal.Footer>
      </Modal>
    </Form>
  );
};

export default ContactModal;
