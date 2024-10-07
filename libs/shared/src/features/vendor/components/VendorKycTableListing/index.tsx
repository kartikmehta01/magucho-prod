import React, { useCallback, useEffect, useState } from 'react';
import { setPageLoader } from '@/segments/loading.Slice';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import ConfirmationModal from '@/components/ConfirmationModal';
import { Table } from '@/components/Table';
import { VendorKycTableActions, KycListingItem } from '../../types';
import { VendorKycListingTableHeaders } from './Column';
import { ButtonTexts, KYC_ACTION_CONTENT } from 'constants/static';
import {
  useGetKycDataMutation,
  useUpdateKycItemCountMutation,
} from '@/service/vendorApiServices/kycManagement';
import useResponse from 'hooks/useResponse';

const VendorKycTableListing = ({
  id,
  url,
  resetUrl,
  refetch,
  setTableRefetch,
}: {
  id: string;
  url: string;
  resetUrl: string;
  setTableRefetch?: (e: boolean) => void;
  refetch?: boolean;
}) => {
  const [vendorKycData, setVendorKycData] = useState<KycListingItem[]>([]);

  const [vendorKycItem, setVendorKycDataItem] = useState<KycListingItem | null>(
    null,
  );

  const dispatch = useAppDispatch(); // Using for loader
  const [pendingAction, setPendingAction] = useState<VendorKycTableActions>(
    VendorKycTableActions.NONE,
  );
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [getVendorsKycdata, response] = useGetKycDataMutation(); //Mutation that we can pass to pagination hook
  const [updateCount, responseForUpdate] = useUpdateKycItemCountMutation();

  useEffect(() => {
    if (id) {
      getVendorsKycdata({ url, id });
    }
  }, [id]);
  const { isLoading, data } = useResponse({ response });
  useEffect(() => {
    if (data) {
      setVendorKycData(data);
      dispatch(setPageLoader(false));
    }
  }, [data]);
  useEffect(() => {
    if (refetch && url && id) {
      getVendorsKycdata({ url, id });
      setTableRefetch && setTableRefetch(false);
    }
  }, [refetch]);
  const handleSuccessCallBack = useCallback(() => {
    getVendorsKycdata({ id, url });
    setPendingAction(VendorKycTableActions.NONE);
  }, [id, url]);
  const { isLoading: isLoadingUpdate } = useResponse({
    response: responseForUpdate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallBack,
  });

  const handleAction = React.useCallback(
    (action: VendorKycTableActions, vendorKycItem: KycListingItem): void => {
      setPendingAction(action);
      setVendorKycDataItem(vendorKycItem);
      handleDetails(action);
    },
    [],
  );
  const closeModal = React.useCallback(
    (): void => setPendingAction(VendorKycTableActions.NONE),
    [],
  );
  const handleDetails = (action: string) => {
    switch (action) {
      case VendorKycTableActions.NONE:
        break;
      case VendorKycTableActions.RESET_COUNT:
        setTitle(KYC_ACTION_CONTENT.EDIT.title);
        setContent(KYC_ACTION_CONTENT.EDIT.content);
        break;
      default:
        break;
    }
  };

  const handlePendingAction = React.useCallback((): void => {
    switch (pendingAction) {
      case VendorKycTableActions.RESET_COUNT:
        if (vendorKycItem?.id)
          updateCount({ id: vendorKycItem?.id, url: resetUrl });
        break;
      default:
        break;
    }
  }, [pendingAction, vendorKycItem, resetUrl]);

  return (
    <div>
      <Table
        columns={VendorKycListingTableHeaders(handleAction)}
        rows={vendorKycData}
        onAction={handleAction}
        isLoading={isLoading}
      />
      <ConfirmationModal
        disabled={isLoadingUpdate}
        title={title}
        YesButtonText={isLoadingUpdate ? ButtonTexts.UPDATING : ButtonTexts.YES}
        content={content}
        open={pendingAction === VendorKycTableActions.RESET_COUNT}
        onClose={closeModal}
        onYes={handlePendingAction}
      />
    </div>
  );
};

export default VendorKycTableListing;
