import { FieldErrors } from 'react-hook-form';
import { UserAddressDto } from '../UserAddresses';
import { ROLES } from '@/features/authentication/types';
import SearchableSelect, { SearchableOptionProps } from '../SearchableSelect';
import Input from '@/elements/Input';
import { hasValidationRules } from 'lib/helper/functional';
import { COMPANY_ADDRESS, LOCATION_MANUAL_ENTRY } from '@/constants';

interface ICommonAddresFormProps {
  cityChnge: (value: string) => void;
  stateChange: (value: string) => void;
  stateOptions: SearchableOptionProps[];
  state: string;
  city?: string;
  errors?: FieldErrors;
  register?: any;
  item?: UserAddressDto | null;
  role?: ROLES;
  setValue?: any;
  hideName?: boolean;
  hidePincode?: boolean;
  hideLatlong?: boolean;
}

export default function CommonAddresForm({
  cityChnge,
  stateChange,
  stateOptions,
  state,
  city,
  errors,
  register,
  item,
  role,
  hideName = false,
  hidePincode = false,
  hideLatlong = true,
}: ICommonAddresFormProps) {
  return (
    <>
      {!hideName && (
        <Input
          name={'name'}
          label={'Label'}
          errors={errors}
          defaultValue={item?.name ?? ''}
          type={'text'}
          register={register}
          required={hasValidationRules('name', COMPANY_ADDRESS)}
        />
      )}
      <Input
        name={'streetAddress'}
        label={'Street Address'}
        type={'text'}
        errors={errors}
        register={register}
        defaultValue={item?.streetAddress ?? ''}
        required={hasValidationRules('streetAddress', COMPANY_ADDRESS)}
      />
      {role === ROLES.user && (
        <Input
          name={'locality'}
          label={'Locality'}
          type={'text'}
          errors={errors}
          register={register}
          defaultValue={item?.locality ?? ''}
          required={false}
        />
      )}
      <SearchableSelect
        name={'state'}
        errors={errors}
        label={'State'}
        placeholder="Select the State"
        onChange={(e: string) => stateChange(e)}
        options={stateOptions}
        defaultValue={
          stateOptions[
            stateOptions.findIndex(
              (item) => item.value === state ?? 'Maharashtra',
            )
          ] ?? ''
        }
        required={hasValidationRules('state', COMPANY_ADDRESS)}
      />
      <Input
        name={'city'}
        type={'text'}
        label={'City'}
        placeholder="Enter the City"
        onChange={(e: string) => cityChnge(e)}
        disabled={(state !== '' || item?.city) && state ? false : true}
        required={hasValidationRules('city', COMPANY_ADDRESS)}
        defaultValue={city}
        errors={errors}
      />

      {!hidePincode && (
        <Input
          name={'postalCode'}
          errors={errors}
          register={register}
          label={'Postal Code'}
          type={'text'}
          defaultValue={item?.postalCode ?? ''}
          required={hasValidationRules('postalCode', COMPANY_ADDRESS)}
        />
      )}
      {role === ROLES.user && (
        <Input
          name={'landmark'}
          label={'Landmark'}
          type={'text'}
          errors={errors}
          register={register}
          defaultValue={item?.landmark ?? ''}
          required={false}
        />
      )}
      {!hideLatlong && (
        <>
          <Input
            name={'lat'}
            errors={errors}
            register={register}
            label={'latitude'}
            type={'number'}
            required={hasValidationRules('lat', LOCATION_MANUAL_ENTRY)}
          />
          <Input
            name={'long'}
            errors={errors}
            register={register}
            label={'longitude'}
            type={'number'}
            required={hasValidationRules('long', LOCATION_MANUAL_ENTRY)}
          />
        </>
      )}
    </>
  );
}
