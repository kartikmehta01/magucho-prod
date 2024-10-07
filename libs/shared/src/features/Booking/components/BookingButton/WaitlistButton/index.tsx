import { Button } from '@/React-Bootstrap';
import { setModalName } from '@/segments/modal.Slice';
import {
  useAddWaitlistItemMutation,
  useDeleteWaitlistItemMutation,
} from '@/service/waitlistApi';
import { APIS_ENDPOINTS } from 'constants/endpoints';
import { useAppDispatch } from 'hooks/storeHook';
import useResponse from 'hooks/useResponse';
import { useCallback } from 'react';
import { AssestTypes } from 'types/asset';
import { ModalName } from '@/types';

const WaitlistButton = ({
  typeOfAsset,
  slotId,
  isLoggedIn,
  isWaitlisted,
  setRefetchSlots,
}: {
  typeOfAsset: AssestTypes;
  slotId?: string;
  isLoggedIn: boolean;
  setRefetchSlots?: () => void;
  isWaitlisted: boolean;
}) => {
  const [addWislistItem, response] = useAddWaitlistItemMutation();
  const [deleteWishlistItem, responseDelete] = useDeleteWaitlistItemMutation();
  const handleSuccessCallback = useCallback(() => {
    if (setRefetchSlots) {
      setRefetchSlots();
    }
  }, [setRefetchSlots]);
  useResponse({
    response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback,
    handleErrorCallback: handleSuccessCallback,
    successToastId: 'waitlistAdd',
    errorToastId: 'errorWaitlistAdd',
  });
  useResponse({
    response: responseDelete,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback,
    handleErrorCallback: handleSuccessCallback,
    successToastId: 'waitlistRemove',
    errorToastId: 'errorWaitlistRemove',
  });
  const dispatch = useAppDispatch();
  const showModal = useCallback(
    (modalName: ModalName): void => {
      dispatch(setModalName(modalName));
    },
    [dispatch],
  );
  const handleWaitlist = useCallback(
    (isWaitlisted: boolean) => {
      if (!isLoggedIn) {
        showModal(ModalName.SIGNIN_MODAL);
      } else if (slotId && typeOfAsset) {
        if (isWaitlisted) {
          deleteWishlistItem({
            url: APIS_ENDPOINTS.waitlist.HOME.replace(
              ':type',
              typeOfAsset,
            ).replace(':slotId', slotId),
          });
        } else {
          addWislistItem({
            url: APIS_ENDPOINTS.waitlist.HOME.replace(
              ':type',
              typeOfAsset,
            ).replace(':slotId', slotId),
          });
        }
      }
    },
    [slotId, typeOfAsset, isLoggedIn],
  );
  return (
    <Button
      variant="primary"
      className="w-100 m-0 mt-2"
      onClick={() => handleWaitlist(isWaitlisted ?? false)}
    >
      {isWaitlisted && isLoggedIn ? 'Leave Waitlist' : 'Join Waitlist'}
    </Button>
  );
};

export default WaitlistButton;
