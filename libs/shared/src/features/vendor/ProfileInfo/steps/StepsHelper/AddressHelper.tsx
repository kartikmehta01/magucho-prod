import {
  AddressInfoMessage,
  DocTypeAddress,
  ErrorMessageType,
  ValidationType,
} from '../../types';

import { APIS_ENDPOINTS } from '@/constants';
import AadharValidation from './Components/AadharValidation';
import CinValidation from './Components/CinValidation';
import GstValidation from './Components/GstValidation';
import { Row } from 'react-bootstrap';
import { memo } from 'react';

interface AddressHelperType extends ValidationType {
  addressDocumentType?: string;
  setIsAddressVerified: (value: boolean) => void;
  isAddressVerified: boolean;
  isConfirm?: React.MutableRefObject<boolean>;
  setIsIdentityVerified: (value: boolean) => void;
  isIdentityVerified: boolean;
  isConsentRequired?: boolean;
  setIsError: (value: boolean) => void;
  companyId?: string;
  setErrorMessages: (value: ErrorMessageType | null) => void;
  setValue: any;
  getValues: any;
  schema: any;
  setSuccessMessages: (message: AddressInfoMessage) => void;
  setChanged?: React.Dispatch<React.SetStateAction<boolean>>;
  setDisableDocChange: React.Dispatch<React.SetStateAction<boolean>>;
}
const AddressHelper = memo(
  ({
    register,
    errors,
    schema,
    addressDocumentType,
    isAddressVerified,
    setIsAddressVerified,
    setSuccessMessages,
    isIdentityVerified,
    setIsIdentityVerified,
    setErrorMessages,
    setValue,
    setIsError,
    getValues,
    setChanged,
    isConfirm,
    isConsentRequired,
    setDisableDocChange,
  }: AddressHelperType) => {
    const addressComponents: Record<DocTypeAddress, React.FC<any>> = {
      [DocTypeAddress.AADHAR]: () => (
        <AadharValidation
          isConsentRequired={isConsentRequired}
          isConfirm={isConfirm}
          register={register}
          errors={errors}
          url={APIS_ENDPOINTS.kyc.HOME}
          isAddressVerified={isAddressVerified}
          setIsAddressVerified={setIsAddressVerified}
          setIsIdentityVerified={setIsIdentityVerified}
          isIdentityVerified={isIdentityVerified}
          setIsError={setIsError}
          setErrorMessages={setErrorMessages}
          setValue={setValue}
          getValues={getValues}
          schema={schema}
          setSuccessMessages={setSuccessMessages}
          setDisableDocChange={setDisableDocChange}
        />
      ),
      [DocTypeAddress.GST]: () => (
        <GstValidation
          register={register}
          errors={errors}
          isAddressVerified={isAddressVerified}
          setIsAddressVerified={setIsAddressVerified}
          setIsIdentityVerified={setIsIdentityVerified}
          isIdentityVerified={isIdentityVerified}
          setErrorMessages={setErrorMessages}
          setValue={setValue}
          url={APIS_ENDPOINTS.kyc.HOME}
          setIsError={setIsError}
          getValues={getValues}
          schema={schema}
          setSuccessMessages={setSuccessMessages}
          setChanged={setChanged}
          setDisableDocChange={setDisableDocChange}
        />
      ),
      [DocTypeAddress.CIN]: () => (
        <CinValidation
          register={register}
          errors={errors}
          isAddressVerified={isAddressVerified}
          setIsAddressVerified={setIsAddressVerified}
          setErrorMessages={setErrorMessages}
          setValue={setValue}
          setIsError={setIsError}
          getValues={getValues}
          url={APIS_ENDPOINTS.kyc.HOME}
          schema={schema}
          setSuccessMessages={setSuccessMessages}
          setChanged={setChanged}
          setDisableDocChange={setDisableDocChange}
        />
      ),
      // Associate other enum values with their respective components
    };
    const addressType: DocTypeAddress = addressDocumentType as DocTypeAddress;

    // Ensure the index used is of type DocTypeIdentity
    const RenderedComponent = addressComponents[addressType];
    return <Row>{RenderedComponent && <RenderedComponent />}</Row>;
  },
);

export default AddressHelper;
