import { DocType, VerificationDocType } from '@/features/vendor/types';
import { memo, useCallback, useEffect, useState } from 'react';

import { FieldErrors } from 'react-hook-form';
import { Form } from '@/React-Bootstrap';
import Input from '@/elements/Input';
import { MANUAL_KYC_SCHEMA } from 'constants/validations';
import SearchableSelect from '../SearchableSelect';
import { hasValidationRules } from 'lib/helper/functional';
import useCityState from 'hooks/useStateCities';

const ManualKycForm = memo(
  ({
    errors,
    register,
    setValue,
    document,
    error,
    getValues,
    verificationType,
  }: {
    errors: FieldErrors;
    register: any;
    setValue: any;
    document: string;
    getValues: any;
    error: boolean;
    verificationType: string | VerificationDocType;
  }) => {
    const { state, stateOptions, setState } = useCityState();
    const [idNumber, setIdNumber] = useState<string>(
      getValues('idNumber') ?? '',
    );
    const [maxDigits, setMaxDigits] = useState<number | undefined>(undefined);
    const [minDigits, setMinDigits] = useState<number | undefined>(undefined);

    const stateChange = useCallback((value: string) => {
      setState(value);
      setValue('address.state', value);
    }, []);

    const handleChange = (e: string) => {
      switch (document) {
        case DocType.AADHAR: {
          return aadharChange(e);
        }
        case DocType.CIN: {
          return cinChange(e);
        }
        case DocType.GST: {
          return gstChange(e);
        }
        case DocType.PAN: {
          return panChange(e);
        }
        default: {
          return false;
        }
      }
    };

    const aadharChange = (e: string) => {
      let value = e;
      value = value.replace(/[^0-9]/g, '');
      setIdNumber(value);
      setValue('idNumber', value);
    };

    const cinChange = (e: string) => {
      let value = e.toUpperCase();
      value = value.replace(/[^A-Z0-9]/g, '');
      setIdNumber(value);
      setValue('idNumber', value);
    };

    const gstChange = (e: string) => {
      let value = e.toUpperCase();
      value = value.replace(/[^A-Z0-9]/g, '');
      setIdNumber(value);
      setValue('idNumber', value);
    };

    const panChange = (e: string) => {
      let value = e.toUpperCase();
      value = value.replace(/[^A-Z0-9]/g, '');
      setIdNumber(value);
      setValue('idNumber', value);
    };

    useEffect(() => {
      getValues('idNumber')
        ? setIdNumber(getValues('idNumber'))
        : setIdNumber('');
    }, [getValues]);

    useEffect(() => {
      switch (document) {
        case DocType.AADHAR: {
          setMaxDigits(12);
          setMinDigits(12);
          setIdNumber('');
          return;
        }
        case DocType.CIN: {
          setMaxDigits(21);
          setMinDigits(undefined);
          setIdNumber('');
          return;
        }
        case DocType.GST: {
          setMaxDigits(15);
          setMinDigits(15);
          setIdNumber('');
          return;
        }
        case DocType.PAN: {
          setMaxDigits(10);
          setMinDigits(undefined);
          setIdNumber('');
          return;
        }
        default: {
          setMaxDigits(undefined);
          setMinDigits(undefined);
          setIdNumber('');
          return;
        }
      }
    }, [document]);

    return (
      document && (
        <div>
          <Input
            label="ID Number"
            name="idNumber"
            placeholder="Enter ID Number"
            type="text"
            register={register}
            errors={errors}
            value={idNumber}
            min={minDigits}
            max={maxDigits}
            onChange={handleChange}
            required={hasValidationRules('idNumber', MANUAL_KYC_SCHEMA)}
          />

          {error && (
            <span className="text-danger mb-2">Invaild {document} Number</span>
          )}

          {verificationType === VerificationDocType.ADDRESS && (
            <div>
              <Form.Label className="inner-title">Address</Form.Label>
              <div className="product-info">
                <Input
                  name={'address.streetAddress'}
                  label={'Street Address'}
                  type={'text'}
                  placeholder={'Enter the Street Address'}
                  errors={errors}
                  register={register}
                  required={true}
                  isNested={true}
                />
                <SearchableSelect
                  name={'address.state'}
                  errors={errors}
                  label={'State'}
                  isNested={true}
                  placeholder="Select the State"
                  onChange={(e: string) => stateChange(e)}
                  options={stateOptions}
                  defaultValue={
                    stateOptions[
                      stateOptions.findIndex(
                        (item) => item.value === state ?? 'Maharashtra',
                      )
                    ]
                  }
                  required={true}
                />
                <Input
                  type="text"
                  name={'address.city'}
                  errors={errors}
                  isNested={true}
                  register={register}
                  label={'City'}
                  placeholder="Enter City"
                  required={true}
                />

                <Input
                  name={'address.postalCode'}
                  errors={errors}
                  register={register}
                  label={'Postal Code'}
                  type={'text'}
                  placeholder={'Enter the Postal Code'}
                  required={true}
                  isNested={true}
                />
              </div>
            </div>
          )}
        </div>
      )
    );
  },
);

export default ManualKycForm;
