'use client';

import GoogleAddress, { GoogleAddressType } from './GoogleAddress';
import Input, { InputProps } from './Input';
import { useCallback, useEffect, useState } from 'react';

import { AssestTypes } from 'types/asset';
import { CREATE_ASSET_STEP_1 } from 'constants/vendor.validations';
import { Col } from '@/React-Bootstrap';
import { FieldErrors } from 'react-hook-form';
import { LocationWithAddress } from 'types/location';
import { hasValidationRules } from 'lib/helper/functional';
import { mappedInfoDescription } from 'constants/static';

interface LocationPropsType extends InputProps {
  item?: LocationWithAddress;
  md?: number;
  index?: number;
  errors: any;
  required: boolean;
  register?: any;
  hoverTitleName?: string;
  hoverTitleAddress?: string;
  typeOfAssest?: AssestTypes;
  defaultLocationName?: string;
  defaultAddressName?: string;
  onMapButtonClick?: () => void;
}

const AutoCompleteAddress = ({
  name,
  label,
  type,
  disabled = false,
  setValue,
  typeOfAssest,
  register,
  placeholder,
  errors,
  className = '',
  defaultValue,
  required = false,
  item,
  hoverTitleName,
  hoverTitleAddress,
  md = 8,
  index = 1,
  defaultLocationName = 'locationName',
  defaultAddressName = 'addressDetails',
  onMapButtonClick,
}: LocationPropsType) => {
  const [address, setAddress] = useState<GoogleAddressType | null>(null);
  const [locationName, setLocationName] = useState<string | null>(null);
  // const [isError, setIsError] = useState<boolean>(false);
  const [externalError, setExternalError] = useState({
    name: '',
    address: '',
  });

  useEffect(() => {
    if (item?.address) {
      setLocationName(item.name);
      const setableObject: any = {
        address: item.address,
        lat: item.lat,
        long: item.long,
        city: item.city,
        state: item.state,
      };
      setAddress(setableObject);
      setLocationName(item.name);
    }
  }, [item, index]);

  function findMessages(obj: FieldErrors, keyToIgnore?: string) {
    let messages: string[] = [];

    function checkRecursively(current: FieldErrors) {
      if (typeof current === 'object' && current !== null) {
        if ('message' in current) {
          messages.push(`${current?.message}`);
        }
        for (let key in current) {
          if (current.hasOwnProperty(key) && key !== keyToIgnore) {
            checkRecursively(current[key] as any);
          }
        }
      }
    }

    checkRecursively(obj);
    return messages;
  }

  useEffect(() => {
    if (errors?.primaryLocation) {
      let errorMessages = findMessages({ ...errors?.primaryLocation });
      if (errorMessages?.length) {
        setExternalError({
          name: '',
          address: errorMessages[0],
        });
      }
    } else if (errors.locations?.length) {
      if (errors.locations[index]) {
        const errorToSet = {
          name: errors.locations[index].name?.message,
          address: findMessages({ ...errors.locations[index] }, 'name')[0],
        };
        setExternalError(errorToSet);
      }
    } else {
      setExternalError({
        name: '',
        address: '',
      });
    }
  }, [errors?.locations, errors?.primaryLocation, index, item]);

  const updateTheLocationValue = useCallback(
    (setableObject: GoogleAddressType | null) => {
      setAddress(setableObject);
      if (setValue) {
        setValue(name, { ...setableObject });
      }
    },
    [setValue],
  );

  return (
    <>
      <Col md={4} id={String(item?.order) ?? 'as'}>
        <Input
          hoverTitle={
            typeOfAssest
              ? mappedInfoDescription.ASSET_CREATION_INFO.LOCATIONS.LOCATION_NAME.replace(
                  'asset',
                  (typeOfAssest as string) ?? 'asset',
                )
              : hoverTitleName
          }
          name={defaultLocationName}
          label={'Location Name'}
          externalError={externalError.name}
          errors={errors}
          type={type}
          onChange={(e) => {
            if (setValue) {
              setValue(name, { name: e });
            }
          }}
          placeholder={'Location Name'}
          defaultValue={defaultValue}
          register={register}
          required={hasValidationRules('locationName', CREATE_ASSET_STEP_1)}
        />
      </Col>
      <Col md={md} className="auto-manual-address-con">
        <GoogleAddress
          setAddress={updateTheLocationValue}
          manuallyAddAddress={updateTheLocationValue}
          name={defaultAddressName}
          type={type}
          address={address}
          hoverTitle={hoverTitleAddress}
          label={label}
          register={register}
          errors={errors}
          externalError={externalError.address}
          placeholder={placeholder}
          defaultValue={defaultValue as string}
          required={required}
          typeOfAssest={typeOfAssest}
          onMapButtonClick={onMapButtonClick}
        />
      </Col>
    </>
  );
};

export default AutoCompleteAddress;
