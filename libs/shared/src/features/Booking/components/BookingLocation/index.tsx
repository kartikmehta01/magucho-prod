import Input from '@/elements/Input';
import { hasValidationRules } from 'lib/helper/functional';
import { BOOKING_VALIDATION } from '../../constant/booking.validation';
import { FieldErrors } from 'react-hook-form';
import { useCallback, useEffect, useState } from 'react';
import Select from '@/elements/Select';
import { states } from 'constants/companyAddressData';
import { BOOKING_VALIDATION_MESSAGE } from '../../constant/message';
import { POSTAL_CODE_ENDPOINT, POSTAL_CODE_REGEX } from '@/constants';
import { PincodeApiResponse, PostOfficeType } from '../../types';
import { Col } from '@/React-Bootstrap';

export default function BookingLocation({
  register,
  setValue,
  trigger,
  errors,
  stateKeyName,
  cityKeyName,
  pincodeKeyName,
  pincodeError,
  setPincodeError,
  resetField,
  defaultState,
  defaultPincode,
}: {
  register?: any;
  setValue?: any;
  trigger?: any;
  errors?: FieldErrors;
  stateKeyName: string;
  cityKeyName: string;
  pincodeKeyName: string;
  pincodeError: string;
  defaultPincode?: number | string;
  defaultState?: string;
  setPincodeError: React.Dispatch<React.SetStateAction<string>>;
  resetField?: any;
}) {
  const [postalResp, setPostalResp] = useState<PincodeApiResponse | undefined>(
    undefined,
  );
  const [pincode, setPincode] = useState<number | undefined>();
  const [addressState, setAddressState] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const setLocationData = useCallback(
    (state: string, city: string) => {
      setAddressState(state);
      setCity(city);
      setValue(stateKeyName, state);
      setValue(cityKeyName, city);
    },
    [cityKeyName, setValue, stateKeyName, defaultPincode],
  );
  useEffect(() => {
    if (defaultState) {
      setAddressState(defaultState);
      setPincode(Number(defaultPincode));
    }
  }, [defaultState]);
  const setNewLocation = useCallback(
    (postOffice: PostOfficeType, addressState?: string) => {
      if (addressState && postOffice.State !== addressState) {
        // setPincodeError('state and pincode doesnt matched.');
        setPincodeError('');
        setLocationData(postOffice.State, postOffice.District);
      } else if (addressState && postOffice.State === addressState) {
        setPincodeError('');
      } else if (!addressState) {
        setPincodeError('');
        setLocationData(postOffice.State, postOffice.District);
      }
    },
    [setPincodeError, setLocationData, defaultPincode],
  );

  const setPincodeErrorMessage = useCallback(
    (postOffice: PostOfficeType, addressState?: string) => {
      if (addressState && postOffice.State !== addressState) {
        setPincodeError(BOOKING_VALIDATION_MESSAGE.POSTAL_CODE.NOT_MATCHED);
      } else if (addressState && postOffice.State === addressState) {
        setPincodeError('');
      }
    },
    [setPincodeError],
  );

  useEffect(() => {
    if (
      postalResp &&
      postalResp?.PostOffice &&
      postalResp?.PostOffice.length > 0
    ) {
      setNewLocation(postalResp.PostOffice[0], addressState);
    } else if (postalResp && !postalResp.PostOffice) {
      setLocationData('', '');
    }
  }, [postalResp]);

  useEffect(() => {
    if (
      postalResp &&
      postalResp?.PostOffice &&
      postalResp?.PostOffice.length > 0
    ) {
      setPincodeErrorMessage(postalResp?.PostOffice[0], addressState);
    } else if (addressState) {
      validatePinCode();
      setPincodeError(BOOKING_VALIDATION_MESSAGE.POSTAL_CODE.REQUIRED);
    }
  }, [addressState]);

  const validatePinCode = async (providedPincode?: number) => {
    setLoading(true);
    const currentPincode =
      providedPincode !== undefined ? providedPincode : pincode;
    const regex = new RegExp(POSTAL_CODE_REGEX);
    if (
      currentPincode &&
      currentPincode > 99999 &&
      regex.test(`${currentPincode}`)
    ) {
      const val = await fetch(`${POSTAL_CODE_ENDPOINT}/${currentPincode}`);
      const resp: [PincodeApiResponse] = await val.json();
      setPostalResp(resp[0]);
      setLoading(false);
    } else {
      setPincodeError(BOOKING_VALIDATION_MESSAGE.POSTAL_CODE.INVALID);
      setLoading(false);
    }
  };

  return (
    <>
      <Col md={6}>
        <Input
          label="Pincode"
          name={pincodeKeyName}
          placeholder="Area pincode"
          type="number"
          defaultValue={defaultPincode}
          register={register}
          disabled={defaultPincode ? true : false}
          errors={errors}
          onChange={(e) => {
            setPincode(e as number);
            resetField(pincodeKeyName);
            setValue(pincodeKeyName, e as number);
            if (e && `${e}`.length === 6) {
              validatePinCode(Number(e));
            }
          }}
          hoverTitle="Pincode"
          required={hasValidationRules(pincodeKeyName, BOOKING_VALIDATION)}
        />
      </Col>
      <Col md={6}>
        <Select
          label="State"
          name={stateKeyName}
          options={states}
          register={register}
          disabled={defaultPincode || loading ? true : false}
          value={addressState ?? ''}
          disabledOption=""
          onChange={async (e) => {
            setAddressState(e as string);
            setValue(stateKeyName, e);
            if (trigger) {
              await trigger(pincodeKeyName);
            }
          }}
          errors={errors}
          required={hasValidationRules(stateKeyName, BOOKING_VALIDATION)}
        />
      </Col>
      <Col md={6}>
        <Input
          label="City"
          name={cityKeyName}
          placeholder="City"
          disabled={defaultPincode || loading ? true : false}
          type="text"
          register={register}
          value={city}
          onChange={(e) => {
            setCity(e as string);
            setValue(cityKeyName, e);
          }}
          errors={errors}
          hoverTitle="City"
          required={hasValidationRules(cityKeyName, BOOKING_VALIDATION)}
        />
      </Col>
    </>
  );
}
