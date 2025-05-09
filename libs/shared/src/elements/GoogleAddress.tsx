import { VALIDATION_MESSAGES, mappedInfoDescription } from '@/constants';
import { useCallback, useEffect, useRef, useState } from 'react';

import AutoCompleteManualEntry from '@/components/CommonAddressForm/AutoCompleteManualEntry';
import Icon from '@/components/Icon';
import Input from './Input';
import LoadingSpinner from '@/components/LoadingSpinner';
import useOutsideClick from 'hooks/useOutsideClick';
import usePlacesService from 'react-google-autocomplete/lib/usePlacesAutocompleteService';

export type GoogleAddressType = {
  address: string;
  lat?: string;
  long?: string;
  city?: string;
  state?: string;
};

export default function GoogleAddress({
  setAddress,
  onTextChange,
  typeOfAssest,
  hoverTitle,
  name,
  label,
  type,
  errors,
  placeholder,
  address,
  defaultValue,
  required,
  clear,
  setClear,
  externalError = '',
  register,
  manuallyAddAddress,
  onMapButtonClick,
}: {
  setAddress: (setableObject: GoogleAddressType | null) => void;
  manuallyAddAddress?: (setableObject: GoogleAddressType) => void;
  onTextChange?: (val: string) => void;
  typeOfAssest?: string;
  hoverTitle?: string;
  name: string;
  label?: string;
  errors?: any;
  type: string;
  externalError?: string;
  placeholder?: string;
  address?: GoogleAddressType | null;
  defaultValue?: string;
  required: boolean;
  clear?: boolean;
  setClear?: React.Dispatch<React.SetStateAction<boolean>>;
  register?: any;
  onMapButtonClick?: () => void;
}) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const outsideRef = useRef<HTMLDivElement>(null);
  const {
    placesService,
    placePredictions,
    getPlacePredictions,
    isPlacePredictionsLoading,
  } = usePlacesService({
    apiKey: String(process.env.NEXT_PUBLIC_ADDRESS_AUTO_COMPLETE_APIKEY),
    options: {
      input: '',
      types: ['establishment', 'geocode'],
      componentRestrictions: { country: 'in' },
    },
  });

  const handleClickOnItem = useCallback(
    (placeId: string) => {
      placesService?.getDetails(
        {
          placeId: placeId,
        },
        (place: any) => {
          try {
            const lat = place.geometry.location.lat();
            const lng = place.geometry.location.lng();
            const setableObject = {
              address: place.formatted_address,
              lat: lat,
              long: lng,
              city:
                place.address_components.find((one: any) =>
                  one.types.includes('locality'),
                )?.long_name ||
                place.address_components.find((one: any) =>
                  one.types.includes('administrative_area_level_3'),
                )?.long_name,
              state: place.address_components.find((one: any) =>
                one.types.includes('administrative_area_level_1'),
              )?.long_name,
            };
            setAddress(setableObject);
          } catch (err) {
            console.error('autocomplete address', err);
            setAddress(null);
          }
        },
      );
      setSearchTerm('');
      getPlacePredictions({ input: '' });
    },
    [placesService],
  );

  useOutsideClick({
    ref: outsideRef,
    excludeParentClassCheck: 'modal-content',
    excludedTagName: 'INPUT',
    callback: () => {
      setSearchTerm('');
      getPlacePredictions({ input: '' });
    },
  });

  const handleChange = useCallback(
    (val: string) => {
      getPlacePredictions({ input: val });
      setSearchTerm(val);
      setAddress({
        lat: undefined,
        long: undefined,
        city: '',
        state: '',
        address: val,
      });
    },
    [getPlacePredictions],
  );

  useEffect(() => {
    if (onTextChange && searchTerm) {
      onTextChange(searchTerm);
    }
  }, [searchTerm]);

  return (
    <div ref={outsideRef} className="p-relative">
      <Input
        hoverTitle={
          hoverTitle
            ? hoverTitle
            : typeOfAssest
            ? mappedInfoDescription.ASSET_CREATION_INFO.LOCATIONS.ADD_LOCATION.replace(
                'asset',
                typeOfAssest as string,
              )
            : hoverTitle
        }
        onChange={handleChange}
        autoComplete={false}
        name={name}
        label={label}
        errors={errors}
        type={type}
        register={register}
        defaultValue={defaultValue}
        externalError={
          externalError ?? VALIDATION_MESSAGES.LOCATION.ADDRESS.REQUIRED
        }
        placeholder={placeholder}
        required={required}
      />
      <div className="auto-complete-suggestion-container">
        {isPlacePredictionsLoading && <LoadingSpinner />}
        {!isPlacePredictionsLoading &&
          placePredictions.map((item) => (
            <div
              key={item.place_id}
              onClick={() => handleClickOnItem(item.place_id)}
              className="auto-complete-suggestion-item"
            >
              <Icon name="location" height={16} width={16} />{' '}
              <span>{item.description}</span>
            </div>
          ))}
        {!isPlacePredictionsLoading &&
          placePredictions.length === 0 &&
          manuallyAddAddress &&
          searchTerm && (
            <div className="auto-complete-suggestion-item">
              <AutoCompleteManualEntry
                address={null}
                addAddress={(add) => {
                  manuallyAddAddress(add);
                  setSearchTerm('');
                }}
                onMapButtonClick={onMapButtonClick}
              />
            </div>
          )}
      </div>
    </div>
  );
}
