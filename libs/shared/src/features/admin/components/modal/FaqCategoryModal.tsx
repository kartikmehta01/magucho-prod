import { Dispatch, SetStateAction, useCallback } from 'react';
import {
  useCreateCategoryOfFaqMutation,
  useEditCategoryOfFaqMutation,
} from '@/service/faqApi';

import Button from 'react-bootstrap/Button';
import { CREATE_FAQ_CAT } from '../../constant/faq.validation';
import Input from '@/elements/Input';
import Modal from 'react-bootstrap/Modal';
import { hasValidationRules } from 'lib/helper/functional';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import useResponse from 'hooks/useResponse';
import { ButtonTexts } from 'constants/static';

type FaqCategory = {
  id: string;
  name: string;
};

type FaqCategoryModal = {
  asset?: FaqCategory;
  setSaveClicked: Dispatch<SetStateAction<boolean>>;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  show: boolean;
};

function FaqCategoryModal({
  asset,
  setSaveClicked,
  setShow,
  show,
}: FaqCategoryModal) {
  const handleClose = useCallback(() => {
    reset({});
    setShow(false);
  }, []);
  const [createCategoryOfFaq, response] = useCreateCategoryOfFaqMutation();
  const [editFaqCategory, responseOfEdit] = useEditCategoryOfFaqMutation();

  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_FAQ_CAT),
    shouldFocusError: true,
  });

  const onSubmitHandler = handleSubmit((bodyData) => {
    if (asset?.id && asset?.name !== bodyData.name) {
      editFaqCategory({ id: asset?.id, body: bodyData });
    } else if (!asset) {
      createCategoryOfFaq({ body: bodyData });
    }
  });
  const handleClear = useCallback(() => {
    reset({});
    setValue('name', '');
  }, [reset, setValue]);
  useEffect(() => {
    if (asset?.id) {
      setValue('name', asset.name);
    } else {
      handleClear();
    }
  }, [asset]);
  const handleSuccessCallback = useCallback(() => {
    handleClose();
    setSaveClicked(true);
    handleClear();
  }, []);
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
    <div
      className="modal show"
      style={{ display: 'block', position: 'initial' }}
    >
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            {asset?.id ? 'Update Category' : 'New Category'}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Input
            label="Category Name"
            name="name"
            placeholder="Enter Name Here"
            type="text"
            register={register}
            errors={errors}
            required={hasValidationRules('name', CREATE_FAQ_CAT)}
          />
        </Modal.Body>

        <Modal.Footer>
          <Button
            className="modal-btn"
            variant="primary"
            onClick={onSubmitHandler}
          >
            {isLoadingEdit || isLoadingCreate
              ? ButtonTexts.SAVING
              : ButtonTexts.SAVE}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default FaqCategoryModal;
