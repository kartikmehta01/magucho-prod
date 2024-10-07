'use client';

import {
  AssetCreateStepPageProps,
  CreateAssetStep2ApiRequest,
} from '@/features/vendor/types';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { APPROVED_MODAL_MESSAGES } from '@/features/vendor/constants/static';
import AdditionalInformation from '@/components/AdditionalInformation';
import { AssestTypes } from '@/types';
import { CREATE_ASSET_STEP_2 } from 'constants/vendor.validations';
import ConfirmationModal from '@/components/ConfirmationModal';
import { Form } from '@/React-Bootstrap';
// import RepeatableChild from '@/components/RepeatableChild';
import { StatusValidator } from 'lib/helper/functional';
import StepperFooter from '@/components/StepperFooter';
import { Steps } from '../AssetCreate';
import { showToast } from '@/toast';
import { useCreateUpdateAssetStepTwoMutation } from '@/service/vendorApiServices/assestManagement';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

export default function AssetRegistrationStep2({
  next,
  pre,
  cancle,
  assetId,
  assetDetails,
  setActiveStep,
  typeOfAssest,
  setModalOpen,
  modalOpen,
  isAssetApproved,
  slug,
}: AssetCreateStepPageProps) {
  const [isDisabled, setIsDisabled] = useState<boolean>(false);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const {
    register,
    setValue,
    getValues,
    trigger,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_ASSET_STEP_2) as any,
    shouldFocusError: true,
  });

  useEffect(() => {
    if (!slug && setActiveStep) {
      setActiveStep(Steps.step1);
    }
  }, [slug, setActiveStep]);

  const [createAssetStep2ApiRequest, response] =
    useCreateUpdateAssetStepTwoMutation();

  const onSubmitHandler = handleSubmit(
    (bodyData: CreateAssetStep2ApiRequest | any) => {
      const filteredBodyData = bodyData.sections.filter(
        (item: any) => item.actionType,
      );
      if (filteredBodyData.length === 0 && next) {
        next();
      }
      if (filteredBodyData.length > 0) {
        const bodyOutput = {
          sections: filteredBodyData,
          assetId,
          url:
            typeOfAssest === AssestTypes.EXPERIENCE
              ? APIS_ENDPOINTS.vendorApiEndpoints.createUpdateExperienceStep2.replace(
                  ':assetId',
                  assetId ?? '',
                )
              : typeOfAssest === AssestTypes.PRODUCT
                ? APIS_ENDPOINTS.vendorApiEndpoints.createUpdateProductStep2.replace(
                    ':assetId',
                    assetId ?? '',
                  )
                : APIS_ENDPOINTS.vendorApiEndpoints.createUpdateTrainignStep2.replace(
                    ':assetId',
                    assetId ?? '',
                  ),
        };
        const approved = isAssetApproved();
        if (assetDetails && assetDetails?.isApproved && approved) {
          return;
        }
        createAssetStep2ApiRequest(bodyOutput);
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

  const listOFAvailablePreviousInfoSection = useMemo(() => {
    return assetDetails?.infoSections;
  }, [assetDetails?.infoSections]);

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
      }
    }
    if (response.isSuccess && next) {
      next();
    }
  }, [response]);

  let callTrigger = false;
  const handleSetValue = useCallback(
    (name: string, value: any) => {
      setValue(name as any, value);
      if (callTrigger) {
        trigger(name);
      }
      callTrigger = true;
    },
    [callTrigger],
  );

  return (
    <Form
      className="form-card repetable-button-parent"
      onSubmit={onSubmitHandler}
    >
      <div className="inner-title">Additional Sections</div>
      <AdditionalInformation
        getValues={getValues}
        errors={errors}
        register={register}
        previousList={listOFAvailablePreviousInfoSection}
        disabled={isDisabled}
        setValue={handleSetValue}
      />
      <StepperFooter<AssetCreateStepPageProps>
        pre={pre}
        cancle={cancle}
        typeOfAssest={typeOfAssest}
        disabled={response?.isLoading}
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
