import {
  AssestTypes,
  ReferralCreate,
  ReferralRequestStatus,
  ReferralSourceType,
} from '@/types';
import { usePathname, useRouter } from 'next/navigation';

import { BookingType } from '.';
import { CREATE_REFERRAL_REQ } from './referral.validation';
import { ReferralRaiseRequestUrl } from '@/features/referral/types';
import TextArea from '@/elements/TextArea';
import { hasValidationRules } from 'lib/helper/functional';
import { refetchServerCalls } from 'serverActions';
import { showToast } from '@/toast';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useRaiseReferralRequestMutation } from '@/service/referralApi';
import { yupResolver } from '@hookform/resolvers/yup';
import ConfirmationModal from '../ConfirmationModal';
import { ButtonTexts } from 'constants/static';

interface ReferralMessageProp extends BookingType {
  typeOfAsset: AssestTypes;
  show: boolean;
  refId?: string;
  setIsRaised: React.Dispatch<React.SetStateAction<boolean>>;
  setRemoveAllInfo: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ReferralMessage({
  requestStatus,
  slug,
  id,
  typeOfAsset,
  show,
  refId,
  setIsRaised,
  setRemoveAllInfo,
}: ReferralMessageProp) {
  const [raiseReferralRequest, response] = useRaiseReferralRequestMutation();
  const pathName = usePathname();
  const router = useRouter();
  const handleClose = () => {
    reset({});
    setRemoveAllInfo(true);
  };
  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_REFERRAL_REQ),
    shouldFocusError: true,
  });

  useEffect(() => {
    if (id) {
      setValue('source', ReferralSourceType.WEBSITE);
      if (
        refId &&
        (!requestStatus || requestStatus === ReferralRequestStatus.REJECTED)
      ) {
        setValue('referralCode', refId);
        setValue('source', ReferralSourceType.REFERRAL);
        setValue('message', 'I have requested with referral Code.');
        onSubmitHandler();
      }
    }
  }, [requestStatus, refId, id, show]);

  const onSubmitHandler = handleSubmit((bodyData) => {
    let url = ReferralRaiseRequestUrl[typeOfAsset];
    url = url.replace('{id}', id);
    raiseReferralRequest({
      url,
      body: bodyData as ReferralCreate,
    });
  });

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error.data.message, 'error');
        setIsRaised(false);
        router.push(pathName || "/");
        handleClose();
        return;
      }
    }
    if (response.isSuccess) {
      if ('message' in response.data && response.data.message) {
        refetchServerCalls(`${typeOfAsset}-${slug}`);
        setIsRaised(true);
        router.push(pathName || "/");
        handleClose();
      }
    }
  }, [response]);

  return (
    <div
      className="modal show"
      style={{ display: 'block', position: 'initial' }}
    >
      <ConfirmationModal
        disabled={response?.isLoading}
        open={show}
        title={'Referral request message'}
        content={''}
        onClose={handleClose}
        onNoClick={handleClose}
        NoButtonText={ButtonTexts.CANCEL}
        YesButtonText={
          response.isLoading ? ButtonTexts.SENDING : ButtonTexts.SEND
        }
        onYes={onSubmitHandler}
        ReactElement={
          <TextArea
            row={8}
            label="Message"
            name="message"
            placeholder="Enter Message Here"
            type="text"
            register={register}
            errors={errors}
            required={hasValidationRules('message', CREATE_REFERRAL_REQ)}
          />
        }
      />
    </div>
  );
}
