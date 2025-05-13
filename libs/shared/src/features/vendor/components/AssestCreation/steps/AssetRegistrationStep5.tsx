import {
  APIS_ENDPOINTS,
  REFUND_URLS,
  VENDOR_ENDPOINTS,
} from 'constants/endpoints';
import {
  AssetCreateStepPageProps,
  PolicyDetail,
} from '@/features/vendor/types';
import {
  POLICY_CONFIGURATION_GUIDE,
  createRefundPolicyUrls,
} from 'constants/static';
import { useCallback, useEffect, useState } from 'react';
import {
  useGetRefundPoliciesQuery,
  useUpdateRefundPolicyMutation,
} from '@/service/vendorApiServices/assetRefundPoilcy';

import { ADD } from '@/assets/images';
import { AssestTypes } from '@/types';
import { AssetStatusModalData } from '@/features/vendor/constants/static';
import { CREATE_ASSET_STEP_5_REMARKS } from 'constants/vendor.validations';
import Toggle from '@/elements/Toggle';
import { Form } from '@/React-Bootstrap';
import HandleConfirmationStatusChange from '@/components/HandleConfirmationStatusChange';
import Icon from '@/components/Icon';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import LoadingSpinner from '@/components/LoadingSpinner';
import RefundPolicyItem from './StepsHelper/RefundPolicyItem';
import { StatusManagementAction } from '@/types';
import StepperFooter from '@/components/StepperFooter';
import TextArea from '@/elements/TextArea';
import { TrainingManagementAction } from '@/features/training/types';
import { buttonTypes } from '@/features/VendorCreation/types';
import { hasValidationRules } from 'lib/helper/functional';
import { showToast } from '@/toast';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useRouter } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';
import { Tooltip } from 'react-tooltip';

export default function AssetRegistrationStep5({
  next,
  cancle,
  pre,
  assetDetails,
  typeOfAssest,
}: AssetCreateStepPageProps) {
  const {
    setValue,
    getValues,
    register,
    handleSubmit,
    clearErrors,
    resetField,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_ASSET_STEP_5_REMARKS),
    shouldFocusError: true,
  });
  const [updateRefundPolicy, updateResponse] = useUpdateRefundPolicyMutation();

  const [statusUrl, setStatusUrl] = useState<string>('');
  const [policyList, setPolicyList] = useState<PolicyDetail[]>([]);
  const [noRefundable, setNoRefundable] = useState<boolean>(false);

  const getUrl = REFUND_URLS[typeOfAssest]?.replace(
    ':slug',
    assetDetails?.slug as string,
  );

  const { data, isLoading, refetch } = useGetRefundPoliciesQuery(
    {
      url: getUrl,
    },
    {
      skip: !assetDetails?.slug,
    },
  );

  useEffect(() => {
    if (policyList) {
      setValue('policies', policyList);
    }
  }, [policyList]);

  const addEmptyPolicy = () => {
    setPolicyList([
      {
        value: 0,
        days: 0,
        hours: 0,
        order: 1,
      },
    ]);
  };

  useEffect(() => {
    if (data) {
      setNoRefundable(data.nonRefundable);
      setValue('nonRefundable', data.nonRefundable);
      setValue('refundRemarks', data.refundRemarks);
      if (data?.refundPolicies && data?.refundPolicies.length) {
        let sortedList = [...data.refundPolicies];
        sortedList = sortedList.sort((a, b) => a?.order - b?.order);
        setPolicyList(sortedList);
      } else {
        addEmptyPolicy();
      }
    } else {
      addEmptyPolicy();
    }
  }, [data]);

  const [showConfirmationModal, setShowConfirmationModal] =
    useState<boolean>(false);
  const closeConfirmationModal = () => {
    setShowConfirmationModal(false);
  };
  useEffect(() => {
    if (noRefundable) {
      resetField('policies');
    }
  }, [noRefundable]);
  const toggleRefundable = useCallback(() => {
    if (!noRefundable) {
      resetField('policies');
    } else {
      addEmptyPolicy();
    }
    setValue('nonRefundable', !noRefundable);
    setNoRefundable(!noRefundable);
  }, [noRefundable, clearErrors]);

  const router = useRouter();
  const redirectToHome = () => {
    switch (typeOfAssest) {
      case AssestTypes.PRODUCT:
        router.push(VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCTS);
        closeConfirmationModal();
        break;
      case AssestTypes.EXPERIENCE:
        router.push(VENDOR_ENDPOINTS.ASSET_MANAGMENT.EXPIRIENCES);
        closeConfirmationModal();
        break;
      case AssestTypes.TRAINING:
        router.push(VENDOR_ENDPOINTS.ASSET_MANAGMENT.TRAININGS);
        closeConfirmationModal();
        break;
      default:
        break;
    }
  };
  const ConfirmationWhenAssetIsDraft = () => {
    if (
      assetDetails &&
      (assetDetails.status === StatusManagementAction.DRAFT ||
        assetDetails.status === StatusManagementAction.REVIEW_REQUESTED)
    ) {
      setShowConfirmationModal(true);
    } else {
      redirectToHome();
    }
  };

  useEffect(() => {
    if (showConfirmationModal) {
      let url = '';
      switch (typeOfAssest) {
        case AssestTypes.PRODUCT:
          url = APIS_ENDPOINTS.vendorApiEndpoints.createProductStep1;
          break;
        case AssestTypes.EXPERIENCE:
          url = APIS_ENDPOINTS.vendorApiEndpoints.createExperienceStep1;
          break;
        case AssestTypes.TRAINING:
          url = APIS_ENDPOINTS.vendorApiEndpoints.createTrainignStep1;
          break;
        default:
          break;
      }
      if (assetDetails && assetDetails.id) {
        setStatusUrl(url);
      }
    }
  }, [showConfirmationModal, assetDetails]);

  const handleAdd = useCallback(() => {
    const previousList = getValues('policies') || [];
    if (previousList && previousList.length < 3) {
      const finalList = [
        ...previousList,
        {
          value: 0,
          days: 0,
          hours: 0,
          order: previousList.length + 1,
        },
      ];
      setPolicyList(finalList);
    }
  }, []);

  const handleDelete = useCallback((order: number) => {
    const previousList = getValues('policies') || [];
    let listToBeUpdated = [...previousList];
    listToBeUpdated = listToBeUpdated.filter((item) => item.order !== order);
    const finalList = [...listToBeUpdated].map((item, index) => {
      return {
        ...item,
        order: index + 1,
      };
    });
    setPolicyList(finalList);
  }, []);

  const onSubmitHandler = handleSubmit((bodyData) => {
    if (assetDetails?.id) {
      const URL = createRefundPolicyUrls[typeOfAssest].replace(
        ':id',
        assetDetails?.id,
      );

      updateRefundPolicy({
        url: URL,
        ...bodyData,
      });
    } else {
      showToast('Invalid Asset Id', 'error');
    }
  });

  const { isLoading: isLoadingUpdate } = useResponse({
    response: updateResponse,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      refetch();
      ConfirmationWhenAssetIsDraft();
    },
  });

  if (isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  return (
    <Form className="form-card" onSubmit={onSubmitHandler}>
      <div className="mb-4">
        <Toggle
          name="nonRefundable"
          register={register}
          errors={errors}
          checked={noRefundable}
          id="refund"
          onChange={(checked) => toggleRefundable()}
          label="No Refund Policy"
          description="By enabling this, no refunds will be issued upon cancellation."
        />
      </div>
      
      {!noRefundable && (
        <div className="mb-5">
          <div className="refund-policy-section mb-4">
            <h5 className="section-title">Set Your Refund Policy</h5>
            <p className="section-description">Customise up to 3 refund rules by defining cancellation periods and refund percentages.</p>
          
            <div className="example-rules mb-0">
              <h6 className="example-title">Example Refund Rules</h6>
              <ul className="mb-0" style={{ paddingLeft: '0', listStyle: 'none' }}>
                <li>Rule 1: Cancel at least 10 days before = 50% refund</li>
                <li>Rule 2: Cancel within 5 days = 25% refund</li>
                <li>Rule 3: Cancel within 24 hours = 10% refund</li>
              </ul>
            </div>
          </div>
          
          <div className="mb-3">
            <div className="refund-rules-container">
              {policyList &&
                policyList.map((item, index) => (
                  <RefundPolicyItem
                    key={String(item.order)}
                    register={register}
                    errors={errors}
                    item={item}
                    onDelete={() => handleDelete(item.order)}
                  />
                ))}
              {errors?.policies && (
                <p className="text-danger mt-2">{errors.policies.message}</p>
              )}
              
              {policyList && policyList.length < 3 && (
                <button 
                  type="button" 
                  className="add-more-button mt-3" 
                  onClick={handleAdd}
                >
                  Add More
                  <span className="plus-icon">+</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="mt-3">
        <TextArea
          row={8}
          label="Remarks (Optional)"
          name="refundRemarks"
          placeholder="Enter Message Here"
          type="text"
          register={register}
          errors={errors}
          required={hasValidationRules(
            'refundRemarks',
            CREATE_ASSET_STEP_5_REMARKS,
          )}
        />
      </div>
      
      <StepperFooter<AssetCreateStepPageProps>
        pre={pre}
        is_submit={true}
        type={buttonTypes.submit}
        cancle={cancle}
        disabled={isLoadingUpdate}
      />
      <HandleConfirmationStatusChange
        modalTitle={AssetStatusModalData.title}
        modalContent={AssetStatusModalData.content}
        showModal={showConfirmationModal}
        onYesClick={redirectToHome}
        onNoClick={redirectToHome}
        closeModal={closeConfirmationModal}
        status={TrainingManagementAction.PENDING}
        url={statusUrl}
        id={assetDetails?.id}
      />
    </Form>
  );
}
