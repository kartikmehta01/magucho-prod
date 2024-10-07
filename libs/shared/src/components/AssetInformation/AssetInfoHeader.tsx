'use client';

import {
  AdminAssetActionsData,
  ButtonTexts,
  publishedCheckListForAdmin,
  publishedCheckListForVendorOptions,
} from 'constants/static';
import { AssestTypes, AssetDetails, StatusManagementAction } from '@/types';
import { StatusHistory, UpdateStatusBody } from '@/features/experience/types';
import {
  StatusValidator,
  StatusValidatorInfo,
  createAssetURL,
  findTruthy,
} from 'lib/helper/functional';
import { useCallback, useMemo, useState } from 'react';

import { ASSET_STATUS_CHANGE_VALIDATION } from '@/features/experience/constants/validations';
import { AdminAssetActions } from '@/features/product/types';
import { Button } from '@/React-Bootstrap';
import ConfirmationModal from '../ConfirmationModal';
import { EDIT } from '@/assets/images';
import Icon from '../Icon';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import { ROLES } from '@/features/authentication/types';
import StatusHistoryTable from '../StatusHistoryTable';
import TextArea from '@/elements/TextArea';
import { VENDOR_ENDPOINTS } from 'constants/endpoints';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useUpdateAssetStatusMutation } from '@/service/vendorApiServices/assetActionsManagement';
import { yupResolver } from '@hookform/resolvers/yup';

interface IAssetInfoHeaderProps {
  name: string;
  assetData?: AssetDetails;
  role: ROLES;
  assetType: AssestTypes;
  refetch: () => void;
}

const AssetInfoHeader = ({
  name,
  role,
  assetType,
  assetData,
  refetch,
}: IAssetInfoHeaderProps) => {
  const [modal, setModal] = useState<boolean>(false);
  const isDisabled = useMemo(() => {
    if (StatusValidator(assetData?.status)) return false;
    return true;
  }, [assetData?.status]);

  const [pendingAction, setPendingAction] = useState<
    StatusManagementAction | AdminAssetActions
  >(StatusManagementAction.PUBLISHED);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    setValue,
  } = useForm({
    resolver: yupResolver(ASSET_STATUS_CHANGE_VALIDATION),
    shouldFocusError: true,
  });
  const [updateAssetStatus, updateResponse] = useUpdateAssetStatusMutation();
  const handleSuccessCallBack = useCallback(() => {
    setModal(false);
    refetch();
  }, [refetch]);
  const handleConfirmation = useCallback(
    (bodyData: UpdateStatusBody) => {
      const body = {
        id: assetData?.id,
        url: createAssetURL(assetType),
        body: { status: pendingAction, remarks: bodyData?.remarks },
      };
      updateAssetStatus(body);
    },
    [pendingAction, assetType, assetData],
  );

  const { isLoading } = useResponse({
    response: updateResponse,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallBack,
  });
  const handleSubmitHandler = handleSubmit((bodyData) => {
    if (bodyData) {
      handleConfirmation(findTruthy(bodyData) as UpdateStatusBody);
    }
  });
  const handleDetails = useCallback(
    (action: StatusManagementAction) => {
      switch (action) {
        case StatusManagementAction.UNLISTED:
          setPendingAction(StatusManagementAction.UNLISTED);
          setTitle(`Unlist ${assetType}`);
          setContent(`Are you sure you want to Unlist ${assetType}?`);
          break;
        case StatusManagementAction.PUBLISHED:
          setPendingAction(StatusManagementAction.PUBLISHED);
          setTitle(`Publish ${assetType}`);
          setContent(`Are you sure you want to Publish ${assetType}?`);
          break;
        case StatusManagementAction.PENDING:
          setPendingAction(StatusManagementAction.PENDING);
          setTitle(`Request ${assetType}`);
          setContent(
            `Are you sure you want to Raise a request for this ${assetType}?`,
          );
          break;
      }
      setModal(true);
    },
    [assetType],
  );
  const handleAdminActions = useCallback(
    (actionStatus: AdminAssetActions) => {
      setValue('status', actionStatus);
      setPendingAction(actionStatus);
      switch (actionStatus) {
        case AdminAssetActions.APPROVED:
          setTitle(AdminAssetActionsData.APPROVED.title);
          setContent(`${AdminAssetActionsData.APPROVED.content}`);
          break;
        case AdminAssetActions.REVIEW_REQUESTED:
          setTitle(AdminAssetActionsData.REQUEST_FOR_REVIEW.title);
          setContent(`${AdminAssetActionsData.REQUEST_FOR_REVIEW.content}`);
          break;
      }
      setModal(true);
    },
    [assetType],
  );

  const AssetManagementUrls = {
    product: VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCTS,
    experience: VENDOR_ENDPOINTS.ASSET_MANAGMENT.EXPIRIENCES,
    training: VENDOR_ENDPOINTS.ASSET_MANAGMENT.TRAININGS,
  };
  const assetEDITURL = {
    [AssestTypes.PRODUCT]: VENDOR_ENDPOINTS.ASSET_MANAGMENT.EDIT.PRODUCT,
    [AssestTypes.EXPERIENCE]: VENDOR_ENDPOINTS.ASSET_MANAGMENT.EDIT.EXPERIENCE,
    [AssestTypes.TRAINING]: VENDOR_ENDPOINTS.ASSET_MANAGMENT.EDIT.TRAINING,
  };
  const handleClose = useCallback(() => {
    setModal(false);
    setPendingAction(AdminAssetActions.NONE);
    reset({});
    setValue('remarks', '');
  }, [reset]);
  return (
    <div className="header-container">
      <h1 className="page-header">
        <span className="my-2 history-back-button">
          {assetType && (
            <Link className="m-2" href={AssetManagementUrls[assetType]}>
              <Icon name="keyboard_backspace" width={18} height={18} />
            </Link>
          )}
        </span>
        <span className="page-header-text">
          {name} ID - {assetData?.name}
        </span>
      </h1>
      <div className="header-btns">
        {((role === ROLES.admin &&
          assetData?.status === StatusManagementAction.PUBLISHED) ||
          (role === ROLES.vendor &&
            StatusValidatorInfo(assetData?.status))) && (
          <Button
            variant="outline-danger"
            onClick={() => {
              handleDetails(
                assetData?.status === StatusManagementAction.PUBLISHED
                  ? StatusManagementAction.UNLISTED
                  : StatusManagementAction.PUBLISHED,
              );
            }}
            className="btn-sm"
            disabled={!StatusValidatorInfo(assetData?.status)}
          >
            {assetData?.status === StatusManagementAction.PUBLISHED
              ? 'Unlist'
              : 'Publish'}{' '}
            {assetType}
          </Button>
        )}

        {role === ROLES.admin &&
          assetData?.status === StatusManagementAction.PENDING && (
            <>
              <Button
                variant="outline-secondary"
                className="btn-sm"
                onClick={() =>
                  handleAdminActions(AdminAssetActions.REVIEW_REQUESTED)
                }
              >
                Request For Change
              </Button>
              <Button
                variant="outline-secondar"
                className="btn-sm"
                style={{ marginLeft: 10 }}
                onClick={() => handleAdminActions(AdminAssetActions.APPROVED)}
              >
                Approve
              </Button>
            </>
          )}
        {role === ROLES.vendor &&
          (assetData?.status === StatusManagementAction.DRAFT ||
            assetData?.status === StatusManagementAction.REVIEW_REQUESTED) && (
            <Button
              variant="outline-secondar"
              className="btn-sm"
              style={{ marginLeft: 10 }}
              onClick={() => {
                handleDetails(StatusManagementAction.PENDING);
              }}
            >
              Send For Review
            </Button>
          )}

        {role === ROLES.vendor && !isDisabled && (
          <Link
            href={`${assetEDITURL[assetType]}&assetId=${
              assetData?.id ?? assetData?.assetId
            }`}
            style={{ marginLeft: 10 }}
          >
            <Button variant="outline-secondary" className="btn-sm">
              <ImageWithPlaceholder
                src={EDIT}
                alt="Edit"
                width={20}
                height={20}
              />
              Edit {name}
            </Button>
          </Link>
        )}
      </div>
      <ConfirmationModal
        open={modal}
        onYes={handleSubmitHandler}
        title={title}
        disabled={isLoading}
        YesButtonText={isLoading ? ButtonTexts.UPDATING : ButtonTexts.YES}
        content={content}
        checkList={
          pendingAction === AdminAssetActions.APPROVED
            ? publishedCheckListForAdmin
            : assetData?.status === StatusManagementAction.UNLISTED ||
                assetData?.status === StatusManagementAction.APPROVED ||
                assetData?.status === StatusManagementAction.EXPIRED
              ? [
                  {
                    label: (
                      <p key="terms">
                        I agree to the{' '}
                        <Link
                          href={VENDOR_ENDPOINTS.ASSET_TERMS_CONDITIONS}
                          target="_blank"
                          title="Terms of Service"
                        >
                          Terms & Conditions
                        </Link>
                      </p>
                    ),
                    value: 'terms',
                  },
                  ...publishedCheckListForVendorOptions,
                ]
              : []
        }
        ReactElement={
          <div className="mt-2">
            <TextArea
              register={register}
              name={'remarks'}
              label={'Remarks'}
              type={'text'}
              row={0}
              errors={errors}
              placeholder="Enter some remarks"
              required={
                pendingAction === AdminAssetActions.REVIEW_REQUESTED
                  ? true
                  : false
              }
            />
            {assetData?.statusHistory && (
              <StatusHistoryTable
                data={assetData?.statusHistory as StatusHistory[]}
              />
            )}
          </div>
        }
        onClose={handleClose}
      />
    </div>
  );
};
export default AssetInfoHeader;
