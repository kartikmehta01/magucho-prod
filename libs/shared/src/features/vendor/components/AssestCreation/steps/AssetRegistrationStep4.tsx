import {
  AssetCreateStepPageProps,
  CreateAssetStep4ApiRequest,
  buttonTypes,
} from '@/features/vendor/types';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { APPROVED_MODAL_MESSAGES } from '@/features/vendor/constants/static';
import { AssestTypes } from '@/types';
import { CREATE_ASSET_STEP_4 } from 'constants/vendor.validations';
import ConfirmationModal from '@/components/ConfirmationModal';
import { Form } from '@/React-Bootstrap';
import LocationLists from '@/components/LocationLists';
import { StatusValidator } from 'lib/helper/functional';
import StepperFooter from '@/components/StepperFooter';
import { Steps } from '../AssetCreate';
import { isArrayDiffer } from '@/features/vendor/constants';
import { showToast } from '@/toast';
import { useCreateUpdateAssetStepFourMutation } from '@/service/vendorApiServices/assestManagement';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';

export default function AssetRegistrationStep4({
  pre,
  cancle,
  assetId,
  typeOfAssest,
  assetDetails,
  next,
  setActiveStep,
  setModalOpen,
  modalOpen,
  isAssetApproved,
}: AssetCreateStepPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const {
    setValue,
    getValues,
    handleSubmit,
    register,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_ASSET_STEP_4),
    shouldFocusError: true,
  });
  const [isDisabled, setIsDisabled] = useState<boolean>(false);

  const [createAssetStep4ApiRequest, response] =
    useCreateUpdateAssetStepFourMutation();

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

  useEffect(() => {
    if (StatusValidator(assetDetails?.status)) {
      setIsDisabled(false);
    } else if (assetDetails) {
      setIsDisabled(true);
    }
  }, [assetDetails]);

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
      }
    }
    if (response.isSuccess) {
      if (next) {
        next();
      }
    }
  }, [response]);

  const onSubmitHandler = handleSubmit(
    (bodyData: CreateAssetStep4ApiRequest) => {
      if (!bodyData.locations) {
        if (next) {
          next();
        }
        return;
      }
      if (assetDetails?.locationList) {
        if (isArrayDiffer(assetDetails?.locationList, bodyData.locations)) {
          const bodyOutput = {
            locations: bodyData.locations,
            assetId,
            url:
              typeOfAssest === AssestTypes.EXPERIENCE
                ? APIS_ENDPOINTS.vendorApiEndpoints.createUpdateExperienceStep4.replace(
                    ':assetId',
                    assetId ?? '',
                  )
                : typeOfAssest === AssestTypes.PRODUCT
                  ? APIS_ENDPOINTS.vendorApiEndpoints.createUpdateProductStep4.replace(
                      ':assetId',
                      assetId ?? '',
                    )
                  : APIS_ENDPOINTS.vendorApiEndpoints.createUpdateTrainignStep4.replace(
                      ':assetId',
                      assetId ?? '',
                    ),
          };
          const approved = isAssetApproved();
          if (assetDetails && assetDetails?.isApproved && approved) {
            return;
          }
          createAssetStep4ApiRequest(bodyOutput as CreateAssetStep4ApiRequest);
        } else {
          if (next) {
            next();
          }
        }
      } else {
        const bodyOutput = {
          locations: bodyData.locations,
          assetId,
          url:
            typeOfAssest === AssestTypes.EXPERIENCE
              ? APIS_ENDPOINTS.vendorApiEndpoints.createUpdateExperienceStep4.replace(
                  ':assetId',
                  assetId ?? '',
                )
              : typeOfAssest === AssestTypes.PRODUCT
                ? APIS_ENDPOINTS.vendorApiEndpoints.createUpdateProductStep4.replace(
                    ':assetId',
                    assetId ?? '',
                  )
                : APIS_ENDPOINTS.vendorApiEndpoints.createUpdateTrainignStep4.replace(
                    ':assetId',
                    assetId ?? '',
                  ),
        };
        const approved = isAssetApproved();
        if (assetDetails && assetDetails?.isApproved && approved) {
          return;
        }
        createAssetStep4ApiRequest(bodyOutput);
      }
    },
  );

  const listOFAvailablePreviouslocationList = useMemo(() => {
    return assetDetails?.locationList;
  }, [assetDetails?.locationList]);

  const handleSetValue = useCallback((name: any, value: any) => {
    setValue(name, value);
    trigger(name);
  }, []);

  return (
    <Form className="form-card" onSubmit={onSubmitHandler}>
      <div className="inner-title">Locations (If any)</div>
      <LocationLists
        getValues={getValues}
        errors={errors}
        register={register}
        previousList={listOFAvailablePreviouslocationList}
        disabled={isDisabled}
        setValue={handleSetValue}
        typeOfAssest={typeOfAssest}
        isDisabled={isDisabled}
      />
      <StepperFooter<AssetCreateStepPageProps>
        pre={pre}
        type={buttonTypes.submit}
        cancle={cancle}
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
          onSubmitHandler();
        }}
        onNoClick={() => {
          setModalOpen(false);
        }}
      />
    </Form>
  );
}
