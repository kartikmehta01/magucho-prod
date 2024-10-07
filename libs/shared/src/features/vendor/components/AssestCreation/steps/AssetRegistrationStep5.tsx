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
import CheckBox from '@/elements/CheckBox';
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
      <div className="inner-title d-flex align-item-center justify-content-between">
        Refund Policy
      </div>
      <CheckBox
        name="nonRefundable"
        register={register}
        errors={errors}
        checked={noRefundable}
        id="refund"
        onChange={toggleRefundable}
        className="form-check-padding-l-0"
        label="No refunds will be issued for cancellations."
      />
      {!noRefundable && (
        <>
          <div className="refund-policy-conf">
            <div className="divider" />
            <ul className="enter-number-fields mb-2">
              {POLICY_CONFIGURATION_GUIDE.map((item) => (
                <li key={item.key}>{item.text}</li>
              ))}
            </ul>
            <div className="divider" />
          </div>

          <div className="d-flex align-items-center mb-3">
            Refund Rules{' '}
            {!noRefundable && policyList && policyList.length < 3 && (
              <span onClick={handleAdd} className="ml-1 c-pointer">
                <Tooltip id={'add-policies'} content="Add refund rules" />
                <ImageWithPlaceholder
                  data-tooltip-id="add-policies"
                  src={ADD}
                  alt="Add"
                  width={24}
                  height={24}
                  className="action-btn"
                />
              </span>
            )}
          </div>
          <ol className="enter-number-fields mb-3">
            {policyList &&
              policyList.map((item) => (
                <div className="d-flex" key={String(item.order)}>
                  <RefundPolicyItem
                    register={register}
                    errors={errors}
                    item={item}
                  />
                  {policyList?.length > 1 && (
                    <span
                      className="ml-1 c-pointer"
                      onClick={() => handleDelete(item.order)}
                    >
                      <Icon name="delete" height={15} width={15} />
                    </span>
                  )}
                </div>
              ))}
            {errors?.policies && (
              <p className="text-danger mt-2">{errors.policies.message}</p>
            )}
          </ol>
        </>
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
