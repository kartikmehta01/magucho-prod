import {
  AddressInfoMessage,
  ErrorMessageType,
} from '@/features/vendor/ProfileInfo/types';
import { Badge, Button, Card, Col, Form } from '@/React-Bootstrap';
import Select, { OptionsProps } from '@/elements/Select';
import { VERIFIED, VERIFIEDDOCUMENT } from '@/assets/images';
import { useCallback, useEffect, useRef, useState } from 'react';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import DocumentRenderer from './kyc/DocumentRenderer';
import ImageWithPlaceholder from 'elements/ImageWithPlaceholder';
import LoadingSpinner from '@/components/LoadingSpinner';
import { ROLES } from '@/features/authentication/types';
import { USER_KYC } from 'constants/vendor.validations';
import { loginUser } from '@/segments/loggedInUser.Slice';
import { useAppDispatch } from 'hooks/storeHook';
import { useForm } from 'react-hook-form';
import { useGetDocumentsQuery } from '@/service/vendorApiServices/kycManagement';
import { yupResolver } from '@hookform/resolvers/yup';
import ErrorRenderer from '@/features/vendor/ProfileInfo/steps/StepsHelper/Renderers/ErrorRenderer';

const UserKyc = () => {
  const {
    register,
    setValue,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(USER_KYC),
    shouldFocusError: true,
  });

  const [docList, setDocList] = useState<OptionsProps[]>([]);
  const [activeDoc, setActiveDoc] = useState<string>('');
  const [isUserVerified, setIsUserVerified] = useState<boolean>();
  const [isError, setIsError] = useState<boolean>(false);
  const [startKyc, setStartKyc] = useState<boolean>(false);
  const [errorMessage, setErrorMessages] = useState<ErrorMessageType | null>();
  const dispatch = useAppDispatch();
  const formRef = useRef<HTMLDivElement>(null);
  const [successMessage, setSuccessMessages] =
    useState<AddressInfoMessage | null>();
  const { data, isLoading } = useGetDocumentsQuery(
    {
      url: APIS_ENDPOINTS.kyc.USER_DOCS,
    },
    {
      refetchOnMountOrArgChange: true,
    },
  );

  const scrollToView = useCallback(() => {
    setTimeout(() => {
      if (formRef.current) {
        formRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    }, 100);
  }, [formRef]);

  const updateErrorMesaage = useCallback((error: ErrorMessageType | null) => {
    setErrorMessages(error);
    setIsError(true);
  }, []);

  useEffect(() => {
    setIsError(false);
  }, [activeDoc, isUserVerified]);

  useEffect(() => {
    if (data) {
      setIsUserVerified(data?.isKycVerified);
      setDocList(data?.itemsToVerifyUser);
    }
  }, [data]);
  useEffect(() => {
    if (docList && docList.length === 1) {
      setActiveDoc(docList[0].value);
    }
  }, [docList, startKyc]);
  const handleSuccessCallBack = useCallback(
    (val: boolean) => {
      if (val) {
        dispatch(loginUser());
        setIsUserVerified(val);
      }
    },
    [dispatch],
  );

  if (isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }
  return (
    <Card className="mb-0">
      <Card.Title>
        Profile Verification (KYC)
        {isUserVerified && (
          <Badge bg="success" className="edit-btn">
            <ImageWithPlaceholder
              src={VERIFIED}
              alt="Verified"
              width={13}
              height={13}
            />
            VERIFIED
          </Badge>
        )}
        {startKyc && !isUserVerified && (
          <Button
            variant="link"
            className="edit-btn me-2"
            onClick={() => setStartKyc(false)}
          >
            Cancel
          </Button>
        )}
      </Card.Title>
      {!isUserVerified && !startKyc && (
        <>
          <div className="center-container">
            <ImageWithPlaceholder
              src={VERIFIEDDOCUMENT}
              alt="Verified"
              width={116}
              height={110}
            />
            <p>VERIFY YOUR PROFILE IN 3 EASY STEPS</p>
          </div>
          <ul className="step-list">
            <li>Enter Your Aadhaar Number</li>
            <li>Enter OTP Shared on Regitered mobile</li>
            <li>Verify</li>
          </ul>
          <Button
            variant="primary"
            onClick={() => {
              setStartKyc(true);
              scrollToView();
            }}
          >
            Start Verification
          </Button>
        </>
      )}

      <Form.Group className="form-group" ref={formRef}>
        {startKyc && docList?.length && isUserVerified === false ? (
          <>
            <Select
              label="Select the document"
              onChange={(e: string) => setActiveDoc(e)}
              name="documents"
              disabled={isUserVerified}
              required={false}
              value={activeDoc}
              disabledOption=""
              options={
                [
                  {
                    label: 'Select the Document',
                    value: '',
                  },
                  ...docList,
                ] as OptionsProps[]
              }
            />
            <DocumentRenderer
              documentTypeUser={activeDoc}
              setIsUserVerified={handleSuccessCallBack}
              isUserVerified={isUserVerified ?? false}
              setErrorMessages={updateErrorMesaage}
              setSuccessMessages={setSuccessMessages}
              setValue={setValue}
              getValues={getValues}
              schema={USER_KYC}
              setIsError={setIsError}
              errors={errors}
              register={register}
              role={ROLES.user}
            />
            {!isUserVerified && isError && errorMessage?.unmatched?.length && (
              <ErrorRenderer
                errorMessage={errorMessage}
                documentType={activeDoc}
              />
            )}
          </>
        ) : successMessage?.name ? (
          <Col md={12}>
            <div className="success-container">
              <h5>{successMessage?.name}</h5>
              <p>
                {successMessage?.streetAddress},{successMessage?.city},
                {successMessage?.state}-{successMessage?.postalCode},
                {successMessage?.country}
              </p>
            </div>
          </Col>
        ) : (
          <></>
        )}
      </Form.Group>
    </Card>
  );
};

export default UserKyc;
