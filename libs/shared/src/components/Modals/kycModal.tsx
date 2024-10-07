import {
  DataFormatter,
  verificationDocs,
} from '@/features/vendor/components/VendorKycTableListing/constants';
import {
  DocType,
  VerificationDocType,
  VerifyVendorKycType,
} from '@/features/vendor/types';
import { DocumentType, KycStep } from '@/features/vendor/ProfileInfo/types';
import Select, { OptionsProps } from '@/elements/Select';
import {
  kycManagementApi,
  useGetDocumentsQuery,
  useVerifyKycMutation,
} from '@/service/vendorApiServices/kycManagement';
import {
  testAadhaar,
  testCIN,
  testGst,
  testPAN,
} from '@/features/vendor/ProfileInfo/constants';
import { useCallback, useEffect, useState } from 'react';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import Button from 'react-bootstrap/Button';
import { ButtonTexts } from 'constants/static';
import { CompanyType } from '@/features/VendorCreation/types';
import { DOCUMENTS_VERIFIED_LIST } from 'constants/queryKey';
import { Form } from '@/React-Bootstrap';
import KycDocument from './document';
import { MANUAL_KYC_SCHEMA } from 'constants/validations';
import ManualKycForm from './manualKycForm';
import Modal from 'react-bootstrap/Modal';
import { setPageLoader } from '@/segments/loading.Slice';
import { showToast } from '@/toast';
import { useAppDispatch } from 'hooks/storeHook';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { yupResolver } from '@hookform/resolvers/yup';

type CategoryModalProps = {
  companyDetails?: CompanyType;
  show: boolean;
  setRefetch: (val: boolean) => void;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
};

function KycModal({
  companyDetails,
  show,
  setShow,
  setRefetch,
}: CategoryModalProps) {
  const handleShow = () => {
    setShow(true);
  };
  const [verifyKyc, response] = useVerifyKycMutation();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(MANUAL_KYC_SCHEMA),
    shouldFocusError: true,
  });
  const [isIdentityVerified, setIsIdentityVerified] = useState<boolean>(false);
  const [isAddressVerified, setIsAddressVerified] = useState<boolean>(false);
  const [docOptions, setDocOptions] = useState<DocumentType[]>([]);

  const [verificationType, setVerificationType] = useState('');
  const [verifyTypeOptions, setVerifyTypeOptions] = useState<OptionsProps[]>(
    [],
  );
  const [outsideError, setOutsideError] = useState<boolean>(false);
  const { data, isLoading, isError, error, isSuccess } = useGetDocumentsQuery(
    {
      url: APIS_ENDPOINTS.kyc.DOCUMENTS,
      companyId: companyDetails?.id,
    },
    {
      skip: !companyDetails?.id,
    },
  );
  const refetchVerifiedDocuments = () => {
    dispatch(kycManagementApi.util.invalidateTags([DOCUMENTS_VERIFIED_LIST]));
  };
  const dispatch = useAppDispatch();
  const [document, setDocumentType] = useState('');
  const CheckValidation = (input: string, type: DocType | string) => {
    switch (type) {
      case DocType.AADHAR: {
        return testAadhaar(input);
      }
      case DocType.CIN: {
        return testCIN(input);
      }
      case DocType.GST: {
        return testGst(input);
      }
      case DocType.PAN: {
        return testPAN(input);
      }
      default: {
        return false;
      }
    }
  };

  useEffect(() => {
    setOutsideError(false);
    setValue('idNumber', '');
    reset({});
  }, [document]);

  const checkOptions = useCallback(
    (
      data: OptionsProps[],
      isIdentityVerified: boolean,
      isAddressVerified: boolean,
    ) => {
      const selectOptions =
        data?.filter((item: OptionsProps) => {
          if (
            isAddressVerified &&
            item?.value === VerificationDocType.ADDRESS
          ) {
            return;
          }
          if (
            isIdentityVerified &&
            item?.value === VerificationDocType.IDENTITY
          ) {
            return;
          }
          return item;
        }) ?? [];
      if (selectOptions && selectOptions.length === 2) {
        selectOptions[0].value
          ? setVerificationType(selectOptions[0].value)
          : setVerificationType(selectOptions[1].value);
      }
      setVerifyTypeOptions(selectOptions);
    },
    [isIdentityVerified, isAddressVerified],
  );

  useEffect(() => {
    if (verificationDocs) {
      checkOptions(verificationDocs, isIdentityVerified, isAddressVerified);
    }
  }, [verificationDocs, isIdentityVerified, isAddressVerified, show]);

  useEffect(() => {
    if (isLoading) {
      dispatch(setPageLoader(true));
    } else if (isError) {
      if (error && 'data' in error) {
        showToast(error?.data?.message, 'error');
      }
      dispatch(setPageLoader(false));
    } else if (isSuccess) {
      if (data) {
        setIsIdentityVerified(data?.isIdentityVerified);
        setIsAddressVerified(data?.isAddressVerified);
        setDocOptions(
          DataFormatter(
            verificationType === VerificationDocType.IDENTITY
              ? data?.itemsToVerifyIdentity ?? []
              : data?.itemsToVerifyAddress ?? [],
          ),
        );
      }
      dispatch(setPageLoader(false));
    }
  }, [isLoading, isSuccess, isError, error]);
  const handleClose = () => {
    reset({});
    setShow(false);
    setVerificationType('');
    setDocumentType('');
  };
  useEffect(() => {
    if (data && verificationType)
      setDocOptions(
        DataFormatter(
          verificationType === VerificationDocType.IDENTITY
            ? data?.itemsToVerifyIdentity ?? []
            : data?.itemsToVerifyAddress ?? [],
        ),
      );
  }, [verificationType, data]);
  const onSubmitHandler = handleSubmit((bodyData) => {
    if (CheckValidation(bodyData.idNumber, document)) {
      let { verificationType, address, ...newBodyData } = bodyData;
      if (bodyData.verificationType === VerificationDocType.ADDRESS) {
        newBodyData = {
          ...newBodyData,
          address: {
            ...bodyData.address,
            name: `${document} Verified Address`,
            country: 'India',
          },
        } as VerifyVendorKycType;
      }
      if (companyDetails && companyDetails?.id) {
        verifyKyc({
          id: companyDetails.id,
          body: {
            ...newBodyData,
            kycStep: KycStep.VALIDATE,
            count: 0,
          },
        });
      }
    } else {
      setOutsideError(true);
    }
  });
  const handleSuccessCallBack = useCallback(() => {
    setRefetch(true);
    handleClose();
  }, []);
  const { isLoading: isLoadingUpdate } = useResponse({
    response,
    ShowSuccessToast: true,
    ShowErrorToast: true,
    handleSuccessCallback: handleSuccessCallBack,
  });

  const [changed, setChanged] = useState<boolean>(false);
  useEffect(() => {
    setValue('verificationType', verificationType);
    setDocumentType('');
    setValue('kycType', '');
    reset({});
    if (companyDetails) {
      setChanged(true);
    }
  }, [verificationType, companyDetails]);

  useEffect(() => {
    if (changed && companyDetails) {
      refetchVerifiedDocuments();
    }
  }, [changed]);
  return (
    <div
      className="modal show"
      style={{ display: 'block', position: 'initial' }}
    >
      <div className="header-with-btn mb-4">
        <h1 className="inner-title">KYB Details</h1>
        <Button className="btn btn-primary me-0" onClick={handleShow}>
          <span className="icon">+</span>
          Add Verification
        </Button>
      </div>

      <Form onSubmit={onSubmitHandler}>
        <Modal show={show} onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title className="mb-0">Add Verification</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            {verificationDocs && (
              <Select
                options={verifyTypeOptions}
                name="verificationType"
                label={'Verification Type'}
                value={verificationType}
                disabledOption=""
                required={true}
                register={register}
                errors={errors}
                onChange={(e: string) => setVerificationType(e)}
              />
            )}

            {verificationType && (
              <KycDocument
                document={document}
                verificationType={verificationType}
                docOptions={docOptions}
                isIdentityVerified={isIdentityVerified}
                setDocumentType={setDocumentType}
                setValue={setValue}
                register={register}
                errors={errors}
              />
            )}

            {verificationType && (
              <ManualKycForm
                setValue={setValue}
                register={register}
                getValues={getValues}
                errors={errors}
                document={document}
                error={outsideError}
                verificationType={verificationType}
              />
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button
              disabled={isLoadingUpdate}
              variant="primary"
              className="modal-btn"
              type="submit"
              onClick={onSubmitHandler}
            >
              {isLoadingUpdate ? ButtonTexts.VERIFYING : ButtonTexts.VERIFY}
            </Button>
          </Modal.Footer>
        </Modal>
      </Form>
    </div>
  );
}

export default KycModal;
