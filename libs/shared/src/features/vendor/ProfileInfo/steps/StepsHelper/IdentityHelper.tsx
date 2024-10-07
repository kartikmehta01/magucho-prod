import { APIS_ENDPOINTS } from '@/constants';
import {
  DocTypeIdentity,
  ErrorMessageType,
  IdentityInfoMessage,
  ValidationType,
} from '../../types';

import AadharValidation from './Components/AadharValidation';
import GstValidation from './Components/GstValidation';
import PanValidation from './Components/PanValidation';
import React, { memo } from 'react';

export interface IdentityHelperProps extends ValidationType {
  identityDocumentType?: DocTypeIdentity | string;
  setIsIdentityVerified: (value: boolean) => void;
  isIdentityVerified: boolean;
  setIsAddressVerified: (value: boolean) => void;
  isAddressVerified: boolean;
  setErrorMessages: (value: ErrorMessageType | null) => void;
  setValue: any;
  getValues: any;
  schema: any;
  setIsError: (value: boolean) => void;
  setIdentitySuccessMessages?: React.Dispatch<
    React.SetStateAction<IdentityInfoMessage | null | undefined>
  >;
  setChanged?: React.Dispatch<React.SetStateAction<boolean>>;
}

const IdentityHelper: React.FC<IdentityHelperProps> = memo(
  ({
    errors,
    register,
    identityDocumentType,
    setIsIdentityVerified,
    isIdentityVerified,
    setIsAddressVerified,
    isAddressVerified,
    setErrorMessages,
    setValue,
    schema,
    setIsError,
    getValues,
    setIdentitySuccessMessages,
    setChanged,
  }: IdentityHelperProps) => {
    const IdentityComponents: Record<DocTypeIdentity, React.FC<any>> = {
      [DocTypeIdentity.AADHAR]: () => (
        <AadharValidation
          register={register}
          url={APIS_ENDPOINTS.kyc.HOME}
          errors={errors}
          setIsIdentityVerified={setIsIdentityVerified}
          isIdentityVerified={isIdentityVerified}
          isAddressVerified={isAddressVerified}
          setIsAddressVerified={setIsAddressVerified}
          setIsError={setIsError}
          setErrorMessages={setErrorMessages}
          setValue={setValue}
          getValues={getValues}
          schema={schema}
        />
      ),
      [DocTypeIdentity.GST]: () => (
        <GstValidation
          register={register}
          url={APIS_ENDPOINTS.kyc.HOME}
          errors={errors}
          setIsIdentityVerified={setIsIdentityVerified}
          isIdentityVerified={isIdentityVerified}
          isAddressVerified={isAddressVerified}
          setIsAddressVerified={setIsAddressVerified}
          setErrorMessages={setErrorMessages}
          setValue={setValue}
          getValues={getValues}
          setIsError={setIsError}
          schema={schema}
          setChanged={setChanged}
        />
      ),
      [DocTypeIdentity.PAN]: () => (
        <PanValidation
          setIdentitySuccessMessages={setIdentitySuccessMessages}
          register={register}
          url={APIS_ENDPOINTS.kyc.HOME}
          errors={errors}
          setIsIdentityVerified={setIsIdentityVerified}
          isIdentityVerified={isIdentityVerified}
          setErrorMessages={setErrorMessages}
          setValue={setValue}
          getValues={getValues}
          setIsError={setIsError}
          schema={schema}
          setChanged={setChanged}
        />
      ),
      // Associate other enum values with their respective components
    };
    const identityType: DocTypeIdentity =
      identityDocumentType as DocTypeIdentity;

    // Ensure the index used is of type DocTypeIdentity
    const RenderedComponent = IdentityComponents[identityType];

    return <div>{RenderedComponent && <RenderedComponent />}</div>;
  },
);

export default IdentityHelper;
