import { Button } from '@/React-Bootstrap';
import {
  RequestManagementAction,
  RequestManagementStatus,
} from '@/features/admin/types';
import { ROLES } from '@/features/authentication/types';
import { useUpdateRequestStatusMutation } from '@/service/adminApiServices/vendorManagement';
import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import { getCookie } from 'cookies-next';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import ConfirmationModal from '../ConfirmationModal';
import useResponse from 'hooks/useResponse';
import { ADMIN_MODAL_CONTENT, ButtonTexts } from 'constants/static';

export default function VendorStatusChange({
  role,
  status,
}: {
  role: ROLES;
  status: string;
}) {
  const [updateRequestStatus, responseForUpdate] =
    useUpdateRequestStatusMutation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestId = getCookie('requestId') || searchParams?.get('requestId') || '';
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [changeStatusTo, setChangeStatusTo] = useState<string>('');
  const [showConfirmationModal, setShowConfirmationModal] =
    useState<boolean>(false);
  const { isLoading } = useResponse({
    response: responseForUpdate,
    ShowSuccessToast: true,
    ShowErrorToast: true,
    handleErrorCallback: () => {
      setShowConfirmationModal(false);
    },
    handleSuccessCallback: () => {
      setShowConfirmationModal(false);
      changeStatusTo === RequestManagementAction.APPROVE_REQUEST
        ? router.push(ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.VENDORS)
        : router.push(ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.REQUESTS);
    },
  });

  const approveRequest = () => {
    setTitle(ADMIN_MODAL_CONTENT.APPROVE_REQUEST.title);
    setContent(ADMIN_MODAL_CONTENT.APPROVE_REQUEST.content);
    setChangeStatusTo(RequestManagementAction.APPROVE_REQUEST);
    setShowConfirmationModal(true);
  };

  const rejectRequest = () => {
    setTitle(ADMIN_MODAL_CONTENT.DENY_REQUEST.title);
    setContent(ADMIN_MODAL_CONTENT.DENY_REQUEST.content);
    setChangeStatusTo(RequestManagementAction.DENY_REQUEST);
    setShowConfirmationModal(true);
  };

  const onYes = () => {
    changeStatusTo &&
      updateRequestStatus({
        id: requestId,
        status: changeStatusTo,
      });
  };

  const handleClose = () => {
    setShowConfirmationModal(false);
  };

  return (
    role === ROLES.admin &&
    status === RequestManagementStatus.SUBMITTED && (
      <>
        <Button
          variant="outline-success"
          className="btn-sm"
          onClick={approveRequest}
        >
          Approve Request
        </Button>
        <Button
          variant="outline-danger"
          className="btn-sm"
          style={{ marginLeft: 10 }}
          onClick={rejectRequest}
        >
          Deny Request
        </Button>
        <ConfirmationModal
          YesButtonText={isLoading ? ButtonTexts.UPDATING : ButtonTexts.YES}
          disabled={isLoading}
          title={title}
          content={content}
          open={showConfirmationModal}
          onClose={handleClose}
          onYes={onYes}
          onNoClick={handleClose}
        />
      </>
    )
  );
}
