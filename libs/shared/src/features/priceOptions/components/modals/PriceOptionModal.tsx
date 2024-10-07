import { Dispatch, SetStateAction, useCallback } from 'react';
import {
  PriceOptionPathEditAndDelete,
  PriceOptionPathGetAndPost,
} from '../../types';
import {
  checkRegularPriceValidation,
  hasValidationRules,
} from 'lib/helper/functional';
import {
  useCreatePriceOptionsMutation,
  useEditPriceOptionsMutation,
} from '@/service/priceOptionApi';

import Button from 'react-bootstrap/Button';
import { CREATE_PRICE_OPTION } from '../../constant/price.validation';
import { Form } from '@/React-Bootstrap';
import Input from '@/elements/Input';
import Modal from 'react-bootstrap/Modal';
import { PriceOptionResp } from '@/types';
import { ROLES } from '@/features/authentication/types';
import { RegularPriceValidationMessageProvider } from '../../constant/static';
import TextArea from '@/elements/TextArea';
import { areJsonObjectsEqual } from '@/features/admin/constant/helper';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

type PriceOptionModalProps = {
  clickedId?: string;
  asset?: PriceOptionResp;
  show: boolean;
  role: ROLES;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  setSaveClicked: Dispatch<SetStateAction<boolean>>;
  typeOfAsset: string;
  minPrice?: number;
  maxPrice?: number;
};

function PriceOptionModal({
  asset,
  show,
  setShow,
  setSaveClicked,
  typeOfAsset,
  clickedId,
  role,
  minPrice = 0,
  maxPrice,
}: PriceOptionModalProps) {
  const handleClose = () => {
    setShow(false);
    setNewAsset(undefined);
    reset({
      name: '',
      description: '',
      price: 0,
      isDefault: false,
    });
  };

  const [externalError, setExternalError] = useState<string>('');
  const [editPriceOptions, response] = useEditPriceOptionsMutation();
  const [newAsset, setNewAsset] = useState<PriceOptionResp>();
  const [createPriceOptions, responseOfCreate] =
    useCreatePriceOptionsMutation();
  const [priceUrl, setPriceUrl] = useState('');

  useEffect(() => {
    if (asset && show) {
      setNewAsset({
        ...asset,
      });
    }
  }, [asset, show]);

  useEffect(() => {
    const idToUpdate = asset?.id || clickedId || '';
    let urlTemplate;
    if (asset?.id) {
      urlTemplate = PriceOptionPathEditAndDelete[typeOfAsset];
    } else {
      urlTemplate = PriceOptionPathGetAndPost[typeOfAsset];
    }

    if (urlTemplate) {
      const url = urlTemplate.replace('{id}', idToUpdate);
      setPriceUrl(url);
    }
  }, [typeOfAsset, asset, clickedId]);

  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_PRICE_OPTION),
    shouldFocusError: true,
  });

  const onSubmitHandler = handleSubmit((bodyData) => {
    if (
      minPrice >= 0 &&
      maxPrice &&
      !checkRegularPriceValidation({
        minPrice,
        maxPrice,
        regularPrice: bodyData?.price,
      })
    ) {
      setExternalError(RegularPriceValidationMessageProvider('Price'));
      return;
    } else {
      setExternalError('');
    }
    const { id, ...rest } = bodyData;
    const changing = {
      name: asset?.name,
      description: asset?.description,
      price: parseInt(asset?.price + ''),
      isDefault: asset?.isDefault,
    };
    if (
      newAsset?.id &&
      !areJsonObjectsEqual({ ...changing }, { ...bodyData })
    ) {
      editPriceOptions({ url: priceUrl, body: rest });
    } else if (!asset) {
      createPriceOptions({ url: priceUrl, body: rest });
    }
  });
  useEffect(() => {
    if (newAsset?.name) {
      setValue('name', newAsset?.name);
      setValue('description', newAsset?.description);
      setValue('price', newAsset?.price);
      setValue('isDefault', newAsset?.isDefault);
    }
  }, [newAsset]);
  const handleSuccessCallback = useCallback(() => {
    setSaveClicked(true);
    handleClose();
  }, []);
  const { isLoading: creationLoading } = useResponse({
    response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback,
  });
  const { isLoading: updateLoading } = useResponse({
    response: responseOfCreate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback,
  });

  return (
    <div
      className="modal show"
      style={{ display: 'block', position: 'initial' }}
    >
      <Form onSubmit={onSubmitHandler}>
        <Modal show={show} onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title className="mb-0">
              {asset ? 'Edit Price Option' : 'New Price Option'}
              {asset ? (
                <p className="c-grey">
                  *Any changes to name, price or description would only reflect
                  for the new scheduled slots.
                </p>
              ) : (
                <p className="c-grey">
                  A New price option would also be created for all existing
                  scheduled slots.
                </p>
              )}
            </Modal.Title>
          </Modal.Header>

          <Modal.Body className="pb-2">
            <Input
              label="Name"
              name="name"
              placeholder="Option Name"
              type="text"
              register={register}
              errors={errors}
              required={
                role === ROLES.admin
                  ? false
                  : hasValidationRules('name', CREATE_PRICE_OPTION)
              }
            />
            <TextArea
              row={6}
              label="Description"
              name="description"
              placeholder="Description"
              type="text"
              register={register}
              required={
                role === ROLES.admin
                  ? false
                  : hasValidationRules('description', CREATE_PRICE_OPTION)
              }
              errors={errors}
            />

            <Input
              label="Price"
              name="price"
              placeholder="Price"
              type="number"
              externalError={externalError}
              min={0}
              register={register}
              required={
                role === ROLES.admin
                  ? false
                  : hasValidationRules('price', CREATE_PRICE_OPTION)
              }
              errors={errors}
            />
            {asset && asset?.isDefault === true ? (
              <Form.Check
                type="checkbox"
                id={`default-checkbox`}
                label={`Set as default?`}
                disabled={true}
                {...register('isDefault')}
                className="ps-0"
              />
            ) : (
              <Form.Check
                type="checkbox"
                id={`default-checkbox`}
                label={`Set as default?`}
                {...register('isDefault')}
                className="ps-0"
              />
            )}
            {!asset?.id && (
              <Form.Check
                type="checkbox"
                id={`updateExistingSlots`}
                label={`Enable this Price for existing scheduled slots`}
                {...register('updateExistingSlots')}
                className="ps-0"
              />
            )}
          </Modal.Body>

          <Modal.Footer>
            <Button
              disabled={updateLoading || creationLoading}
              className="modal-btn"
              variant="primary"
              type="submit"
              onClick={onSubmitHandler}
            >
              {updateLoading || creationLoading ? 'Saving...' : 'Save'}
            </Button>
          </Modal.Footer>
        </Modal>
      </Form>
    </div>
  );
}

export default PriceOptionModal;
