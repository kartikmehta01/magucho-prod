import { Dispatch, SetStateAction, useCallback } from 'react';
import { Row } from '@/React-Bootstrap';
import {
  useCreateServiceLocationMutation,
  useEditServiceLocationMutation,
} from '@/service/serviceLocationApi';

import AutoCompleteAddress from '@/elements/AutoCompleteAddress';
import Button from 'react-bootstrap/Button';
import { CREATE_SERVICE_LOCATION } from '../../constant/location.validation';
import Modal from 'react-bootstrap/Modal';
import { ServiceLocationResp } from '@/types';
import { areJsonObjectsEqual } from '../../constant/helper';
import { hasValidationRules } from 'lib/helper/functional';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import useResponse from 'hooks/useResponse';
import { ButtonTexts } from 'constants/static';

type FaqCreateUpdateModalProps = {
  setSaveClicked: Dispatch<SetStateAction<boolean>>;
  location?: ServiceLocationResp;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  show: boolean;
};

function LocationCreateUpdateModal({
  setSaveClicked,
  location,
  setShow,
  show,
}: FaqCreateUpdateModalProps) {
  const handleClose = () => {
    reset({});
    setShow(false);
  };
  const [createServiceLocation, response] = useCreateServiceLocationMutation();
  const [editServiceLocation, responseOfEdit] =
    useEditServiceLocationMutation();
  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_SERVICE_LOCATION),
    shouldFocusError: true,
  });
  const handleSuccessCallback = useCallback(() => {
    handleClose();
    setSaveClicked(true);
  }, []);
  const onSubmitHandler = handleSubmit((bodyData) => {
    if (
      location?.id &&
      !areJsonObjectsEqual(
        {
          name: location.name,
          address: location.address,
          lat: location.lat,
          long: location.long,
          city: location.city,
          state: location.state,
        },
        bodyData.location,
      )
    ) {
      editServiceLocation({ id: location?.id, body: bodyData.location });
    } else if (!location) {
      createServiceLocation({ body: bodyData.location });
    }
  });
  const { isLoading: isLoadingCreate } = useResponse({
    response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  const { isLoading: isLoadingEdit } = useResponse({
    response: responseOfEdit,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });

  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title className="mb-0">
          {location?.slug ? 'Update ' : 'New '} Service Location
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Row>
          <AutoCompleteAddress
            setValue={(_: string, value: any) => setValue('location', value)}
            required={hasValidationRules('location', CREATE_SERVICE_LOCATION)}
            label="Location address (select or manually add)"
            name="location"
            placeholder="Location address"
            type="text"
            errors={errors}
            hoverTitle={`Service location for product.`}
            item={location}
          />
        </Row>
      </Modal.Body>

      <Modal.Footer>
        <Button
          disabled={isLoadingCreate || isLoadingEdit}
          variant="primary"
          className="modal-btn"
          onClick={onSubmitHandler}
        >
          {isLoadingCreate || isLoadingEdit
            ? ButtonTexts.SAVING
            : ButtonTexts.SAVE}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default LocationCreateUpdateModal;
