'use client';

import {
  AssetCreateStepPageProps,
  CreateAssetStep3ApiRequest,
  buttonTypes,
} from '@/features/vendor/types';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { APPROVED_MODAL_MESSAGES } from '@/features/vendor/constants/static';
import { AssestTypes } from '@/types';
import AttachDocument from '@/components/AttachDocument';
import { CREATE_ASSET_STEP_3 } from 'constants/vendor.validations';
import ConfirmationModal from '@/components/ConfirmationModal';
import { Form } from '@/React-Bootstrap';
// import RepeatableChild from '@/components/RepeatableChild';
import { StatusValidator } from 'lib/helper/functional';
import StepperFooter from '@/components/StepperFooter';
import { Steps } from '../AssetCreate';
import { doTheyDiffer } from '@/features/vendor/constants';
import { useCreateUpdateAssetStepThreeMutation } from '@/service/vendorApiServices/assestManagement';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useSearchParams } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';

export default function AssetRegistrationStep3({
  next,
  pre,
  cancle,
  assetId,
  typeOfAssest,
  setActiveStep,
  assetDetails,
  setModalOpen,
  modalOpen,
  isAssetApproved,
}: AssetCreateStepPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const {
    setValue,
    handleSubmit,
    register,
    getValues,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_ASSET_STEP_3) as any,
    shouldFocusError: true,
  });

  const [isDisabled, setIsDisabled] = useState<boolean>(false);
  const searchParams = useSearchParams();
  useEffect(() => {
    if (
      (searchParams?.get('assetId') === null ||
        searchParams?.get('assetId') === undefined) &&
      setActiveStep
    ) {
      setActiveStep(Steps.step1);
    }
  }, [searchParams?.get('assetId'), setActiveStep]);

  const [createAssetStep3ApiRequest, response] =
    useCreateUpdateAssetStepThreeMutation();

  const listOFAvailablePreviousDocuments = useMemo(() => {
    return assetDetails?.documents;
  }, [assetDetails?.documents]);

  const onSubmitHandler = handleSubmit(
    (bodyData: CreateAssetStep3ApiRequest | any) => {
      const filteredBodyData =
        bodyData?.documents?.filter((item: any) => item.actionType) || [];
      if (
        doTheyDiffer(
          listOFAvailablePreviousDocuments,
          filteredBodyData,
          'object',
        ) &&
        filteredBodyData.length
      ) {
        const bodyOutput = {
          documents: filteredBodyData,
          assetId,
          url:
            typeOfAssest === AssestTypes.EXPERIENCE
              ? APIS_ENDPOINTS.vendorApiEndpoints.createUpdateExperienceStep3.replace(
                  ':assetId',
                  assetId ?? '',
                )
              : typeOfAssest === AssestTypes.PRODUCT
                ? APIS_ENDPOINTS.vendorApiEndpoints.createUpdateProductStep3.replace(
                    ':assetId',
                    assetId ?? '',
                  )
                : APIS_ENDPOINTS.vendorApiEndpoints.createUpdateTrainignStep3.replace(
                    ':assetId',
                    assetId ?? '',
                  ),
        };
        const approved = isAssetApproved();
        if (assetDetails && assetDetails?.isApproved && approved) {
          return;
        }
        createAssetStep3ApiRequest(bodyOutput);
      } else if (next) {
        next();
      }
    },
  );

  useEffect(() => {
    if (StatusValidator(assetDetails?.status)) {
      setIsDisabled(false);
    } else if (assetDetails) {
      setIsDisabled(true);
    }
  }, [assetDetails]);

  const { isLoading } = useResponse({
    response,

    ShowErrorToast: true,
    handleSuccessCallback: () => {
      if (next) {
        next();
      }
    },
  });

  const handleFileChanges = useCallback((name: any, content: any) => {
    setValue(name, content);
    trigger(name);
  }, []);

  return (
    <Form className="form-card" onSubmit={onSubmitHandler}>
      <div className="inner-title">Attach Documents (If any)</div>
      <AttachDocument
        getValues={getValues}
        errors={errors}
        register={register}
        previousList={listOFAvailablePreviousDocuments}
        disabled={isDisabled}
        setValue={handleFileChanges}
      />
      <StepperFooter<AssetCreateStepPageProps>
        pre={pre}
        cancle={cancle}
        type={buttonTypes.submit}
        disabled={isLoading}
      />
      <ConfirmationModal
        title={APPROVED_MODAL_MESSAGES.title}
        content={APPROVED_MODAL_MESSAGES.content}
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
        }}
        onYes={() => {
          // setModalOpen(false);
          onSubmitHandler();
        }}
        onNoClick={() => {
          setModalOpen(false);
        }}
      />
    </Form>
  );
}
