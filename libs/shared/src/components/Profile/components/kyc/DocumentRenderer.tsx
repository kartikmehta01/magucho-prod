import AadharValidation from '@/features/vendor/ProfileInfo/steps/StepsHelper/Components/AadharValidation';
import {
  AddressInfoMessage,
  ErrorMessageType,
  ValidationType,
} from '@/features/vendor/ProfileInfo/types';
import React, { memo } from 'react';
import { DocTypeIdentityUser } from '../../types';
import { APIS_ENDPOINTS } from 'constants/endpoints';
import { ROLES } from '@/features/authentication/types';

interface DocumentRendererProps extends ValidationType {
  documentTypeUser?: DocTypeIdentityUser | string;
  setIsUserVerified: (value: boolean) => void;
  isUserVerified: boolean;
  setErrorMessages: (value: ErrorMessageType | null) => void;
  setSuccessMessages: (message: AddressInfoMessage) => void;
  setValue: any;
  getValues: any;
  schema: any;
  setIsError: (value: boolean) => void;
  role?: ROLES;
}

const DocumentRenderer: React.FC<DocumentRendererProps> = memo(
  ({
    errors,
    register,
    documentTypeUser,
    setIsUserVerified,
    isUserVerified,
    setErrorMessages,
    setValue,
    setSuccessMessages,
    schema,
    setIsError,
    role,
    getValues,
  }: DocumentRendererProps) => {
    const DocumentComponents: Record<DocTypeIdentityUser, React.FC<any>> = {
      [DocTypeIdentityUser.AADHAR]: () => (
        <AadharValidation
          register={register}
          errors={errors}
          setIsIdentityVerified={() => ''}
          isIdentityVerified={isUserVerified}
          setIsAddressVerified={setIsUserVerified}
          setIsError={setIsError}
          setErrorMessages={setErrorMessages}
          setValue={setValue}
          url={APIS_ENDPOINTS.kyc.USER_VERIFY}
          getValues={getValues}
          setSuccessMessages={setSuccessMessages}
          schema={schema}
          role={role}
        />
      ),
    };
    const documentType: DocTypeIdentityUser =
      documentTypeUser as DocTypeIdentityUser;

    // Ensure the index used is of type DocTypeIdentity
    const RenderedComponent = DocumentComponents[documentType];

    return <div>{RenderedComponent && <RenderedComponent />}</div>;
  },
);

export default DocumentRenderer;
