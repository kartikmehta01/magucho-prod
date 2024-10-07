'use client';

import AddressView, { generateAddressId } from './AddressView';
import { COUNTRY_CODE, mappedInfoDescription } from 'constants/static';
import { Col, Form, Row } from '@/React-Bootstrap';
import { useCallback, useEffect, useRef, useState } from 'react';

import { ADD } from '@/assets/images';
import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import CheckBox from '@/elements/CheckBox';
import { EDIT } from '@/assets/images';
import { FieldErrors } from 'react-hook-form';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Input from '@/elements/Input';
import Link from 'next/link';
import PhoneInput from '@/elements/phoneInput';
import { ProfilInfoTabs } from '@/components/Profile/types';
import { ResponseBooking } from '@/features/Booking/types';
import TextArea from '@/elements/TextArea';
import { UserAddressDto } from '@/components/UserAddresses';
import { hasValidationRules } from 'lib/helper/functional';
import { useGetUserAddressesQuery } from '@/service/userAddressApi';

export interface IBookingFormProps {
  register: any;
  errors: FieldErrors;
  bookingInfo?: ResponseBooking;
  schema: any;
  setValue: any;
  addressId?: string;
  handleSaveDetails?: (obj: { [key: string]: string | boolean }) => void;
}
const BookingForm = ({
  register,
  errors,
  bookingInfo,
  setValue,
  schema,
  addressId,
  handleSaveDetails,
}: IBookingFormProps) => {
  const myElementRef = useRef<HTMLDivElement | null>(null);
  const scrollToElement = () => {
    if (myElementRef.current)
      myElementRef?.current.scrollIntoView({ behavior: 'smooth' });
  };
  const { data } = useGetUserAddressesQuery({});
  const [phoneNumber, setPhoneNumber] = useState<string>();
  const [isAddressSelected, setIsAddressSelected] = useState<boolean>();
  useEffect(() => {
    if (data) {
      const address = data?.find((item: UserAddressDto) => item.isVerified);
      if (address) {
        handleAddressSelection(address);
      }
    }
  }, [data]);
  const checkAddressError = (errorKeys: string[]) => {
    let addressKeys = [
      'billingAddress1',
      'billingAddress2',
      'billingCity',
      'billingState',
      'billingCountry',
      'billingPostalCode',
    ];
    let result = false;
    if (errorKeys && addressKeys) {
      addressKeys.map((item) => {
        if (errorKeys.includes(item) && !result) {
          result = true;
        }
      });
    }
    return result;
  };
  function getLocationString(item: UserAddressDto) {
    if (item.locality && item.landmark) {
      return item.locality + item.landmark;
    } else if (item.locality) {
      return item.locality;
    } else if (item.landmark) {
      return item.landmark;
    } else {
      return '';
    }
  }
  const handleAddressSelection = useCallback(
    (item: UserAddressDto) => {
      setValue('billingAddress1', item.streetAddress);
      setValue('billingAddress2', getLocationString(item));
      setValue('billingCity', item.city);
      setValue('billingState', item.state);
      setValue('billingCountry', item.country);
      setValue('billingPostalCode', item.postalCode);
      setIsAddressSelected(true);
      if (handleSaveDetails) handleSaveDetails({ addressId: item?.id ?? '' });
    },
    [handleSaveDetails],
  );

  useEffect(() => {
    if (addressId) {
      data?.map((item: UserAddressDto) => {
        if (item.id === addressId) {
          handleAddressSelection(item);
        }
      });
    }
  }, [addressId]);
  useEffect(() => {
    if (checkAddressError(Object?.keys(errors))) {
      setIsAddressSelected(false);
      scrollToElement();
    }
  }, [errors]);

  const handlePhoneChange = (e: string) => {
    setPhoneNumber(e);
    setValue && setValue('contactNumber', e);
  };
  return (
    <div>
      <section className="option-section">
        <h4 className="opt-section-title">Contact Details</h4>
        <Row>
          <Col md={6}>
            <Input
              label="Email Address"
              name="email"
              placeholder="Email Address"
              type="text"
              register={register}
              errors={errors}
              onChange={(e: string) => {
                if (handleSaveDetails) handleSaveDetails({ email: e });
              }}
              disabled={bookingInfo?.email ? true : false}
              hoverTitle={mappedInfoDescription.BOOKING_DETAILS.EMAIL}
              required={hasValidationRules('email', schema)}
            />
          </Col>
          <Col md={6}>
            <PhoneInput
              label="Phone Number"
              name="contactNumber"
              disabled={bookingInfo?.contactNumber ? true : false}
              placeholder="Registered Phone Number"
              type="text"
              register={register}
              options={COUNTRY_CODE}
              errors={errors}
              max={10}
              onChange={(e: string) => {
                handlePhoneChange(e);
                if (handleSaveDetails) handleSaveDetails({ contactNumber: e });
              }}
              value={phoneNumber}
              hoverTitle={mappedInfoDescription.BOOKING_DETAILS.PHONE}
              required={hasValidationRules('contactNumber', schema)}
            />
          </Col>
          <Col md={6}>
            <Input
              label="First Name"
              name="billingFirstName"
              placeholder="First Name"
              type="text"
              disabled={bookingInfo?.billingFirstName ? true : false}
              register={register}
              errors={errors}
              onChange={(e: string) => {
                if (handleSaveDetails)
                  handleSaveDetails({ billingFirstName: e });
              }}
              hoverTitle={mappedInfoDescription.BOOKING_DETAILS.FIRST_NAME}
              required={hasValidationRules('billingFirstName', schema)}
            />
          </Col>
          <Col md={6}>
            <Input
              label="Last Name"
              name="billingLastName"
              placeholder="Last Name"
              type="text"
              disabled={bookingInfo?.email ? true : false}
              register={register}
              onChange={(e: string) => {
                if (handleSaveDetails)
                  handleSaveDetails({ billingLastName: e });
              }}
              errors={errors}
              hoverTitle={mappedInfoDescription.BOOKING_DETAILS.LAST_NAME}
              required={hasValidationRules('billingLastName', schema)}
            />
          </Col>
        </Row>
      </section>
      <section className="option-section">
        <h4
          ref={myElementRef}
          className="opt-section-title d-flex align-items-center justify-content-between"
        >
          Billing Address
          <div>
            {!bookingInfo?.email && (
              <Link
                href={`${APPLICATION_ENDPOINTS.MY_PROFILE}?activeTab=${ProfilInfoTabs.SHIPPING}&isBooking=true`}
                className="c-pointer me-2"
              >
                <ImageWithPlaceholder
                  src={ADD}
                  alt="Add"
                  width={24}
                  height={24}
                  className="action-btn"
                />
              </Link>
            )}
          </div>
        </h4>
        <div className="address-list-container">
          {data?.map((item) => (
            <div className="address-list c-pointer" key={item.id}>
              <div className="custom-radio small c-pointer">
                <Form.Check
                  disabled={bookingInfo?.email ? true : false}
                  label={<AddressView address={item} />}
                  type="radio"
                  checked={addressId === item.id}
                  onChange={() => handleAddressSelection(item)}
                  id={item.id}
                  className="ps-0"
                  name="userAddress"
                  defaultChecked={item.isVerified}
                />
              </div>
              {!item.isVerified && !bookingInfo?.email && (
                <Link
                  className="btn btn-link"
                  href={`${APPLICATION_ENDPOINTS.MY_PROFILE}?activeTab=${ProfilInfoTabs.SHIPPING}&addressId=${item.id}&isBooking=true`}
                >
                  <ImageWithPlaceholder
                    src={EDIT}
                    height={20}
                    width={20}
                    alt="edit"
                  />
                </Link>
              )}
            </div>
          ))}
        </div>
        {isAddressSelected === false && (
          <p className="text-danger">
            {data?.length
              ? 'Select a Billing Address'
              : 'Add a Billing Address'}
          </p>
        )}
      </section>

      <section className="option-section">
        <h4 className="opt-section-title">Additional Detail</h4>

        <Row>
          <Col md={12}>
            <TextArea
              label="Comment"
              name="comment"
              placeholder="Comment (if any...)"
              type="text"
              disabled={bookingInfo?.email ? true : false}
              register={register}
              errors={errors}
              onChange={(e: string) => {
                if (handleSaveDetails) handleSaveDetails({ comment: e });
              }}
              hoverTitle={mappedInfoDescription.BOOKING_DETAILS.COMMENT}
              required={hasValidationRules('comment', schema)}
              row={4}
            />
          </Col>
          <Col md={12}>
            <CheckBox
              label="Is it a gift?"
              name="isGift"
              register={register}
              onChange={(e: any) => {
                if (handleSaveDetails)
                  handleSaveDetails({ isGift: e?.target?.checked });
              }}
              errors={errors}
              disabled={bookingInfo?.email ? true : false}
              className="no-check-padding"
            />
          </Col>
        </Row>
      </section>
    </div>
  );
};

export default BookingForm;
