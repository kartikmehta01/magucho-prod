import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import RequestProfile from './RequestProfile';
import { useChangeRequestStatusMutation } from '@/service/referralApi';
import { showToast } from '@/toast';
import { ReferralRequestStatus } from '@/types';

interface Props {
  fullName?: string;
  billingFirstName?: string;
  billingLastName?: string;
}
interface UserRequestModalProps<T extends Props> {
  item: T;
  isReferralRequest?: boolean;
  preText?: string;
  setTableRefetch: Dispatch<SetStateAction<boolean>>;
}

export default function UserRequestModal<T extends Props>({
  item,
  isReferralRequest = true,
  setTableRefetch,
  preText = '',
}: UserRequestModalProps<T>) {
  const [show, setShow] = useState(false);
  const [changeRequestStatus, responseOfDel] = useChangeRequestStatusMutation();
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // Use a conditional type assertion to access properties based on T
  const actions = [
    {
      name: 'Approve',
      func: () => {
        changeRequestStatus({
          id: (item as any)?.id,
          requestStatus: ReferralRequestStatus.APPROVED,
          assetType: (item as any).assetType,
        });
        handleClose();
      },
      variant: 'primary',
      className: 'btn-green',
    },
    {
      name: 'Deny',
      func: () => {
        changeRequestStatus({
          id: (item as any)?.id,
          requestStatus: ReferralRequestStatus.REJECTED,
          assetType: (item as any).assetType,
        });
        handleClose();
      },
      variant: 'danger',
      className: 'btn-red',
    },
  ];

  useEffect(() => {
    if (responseOfDel.isError) {
      if ('data' in responseOfDel.error) {
        showToast(responseOfDel.error.data.message, 'error');
        return;
      }
    }
    if (responseOfDel.isSuccess) {
      if (
        typeof responseOfDel.data === 'object' &&
        'message' in responseOfDel.data
      ) {
        if (typeof responseOfDel.data.message === 'string') {
          showToast(responseOfDel.data.message, 'success');
          //   item.requestStatus = responseOfDel.data.data.requestStatus;
        }
      }
      setTableRefetch(true);
      //   setSaveClicked(true);
    }
  }, [responseOfDel]);

  return (
    <>
      <p onClick={handleShow} className="link">
        {isReferralRequest ? (
          `${preText} ${(item as T)?.fullName}`
        ) : item?.fullName ? (
          <>{item.fullName}</>
        ) : (
          <>
            {(item as T)?.billingFirstName} {(item as T)?.billingLastName}
          </>
        )}
      </p>

      <RequestProfile
        req={item as any}
        show={show}
        isReferralRequest={isReferralRequest}
        handleClose={handleClose}
        handleShow={handleShow}
        actions={actions}
      />
    </>
  );
}
