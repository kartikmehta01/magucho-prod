import { CategoryReqType, CategoryUpload, UploadCategory } from '@/types';
import { Dispatch, SetStateAction, useCallback } from 'react';
import {
  hasValidationRules,
  removePreviewBeforeUploadCall,
} from 'lib/helper/functional';
import {
  useCreateCategoryMutation,
  useEditCategoryMutation,
} from '@/service/categoryApi';

import Button from 'react-bootstrap/Button';
import { ButtonTexts } from 'constants/static';
import { CREATE_CATEGORY } from '../../constant/category.validation';
import CategoryImageUpload from '../category/CategoryImageUpload';
import { Form } from '@/React-Bootstrap';
import Input from '@/elements/Input';
import Modal from 'react-bootstrap/Modal';
import { Row } from '@/React-Bootstrap';
import TextArea from '@/elements/TextArea';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

type assetProp = {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  displayPriority: number;
  images: CategoryUpload[];
};

type CategoryModalProps = {
  asset?: assetProp | null;
  show: boolean;
  setShow: () => void;
  setSaveClicked: Dispatch<SetStateAction<string | undefined>>;
};

function CategoryModal({
  asset,
  show,
  setShow,
  setSaveClicked,
}: CategoryModalProps) {
  const [editCategory, response] = useEditCategoryMutation();
  const [newAsset, setNewAsset] = useState<CategoryReqType | null>();
  const [createCategory, responseOfCreate] = useCreateCategoryMutation();

  useEffect(() => {
    if (asset) {
      const { images, ...rest } = asset;
      setNewAsset({
        ...rest,
        categoryImages: images,
      });
    }
  }, [asset]);

  const {
    register,
    setValue,
    getValues,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_CATEGORY),
    shouldFocusError: true,
  });

  const onSubmitHandler = handleSubmit((bodyData) => {
    const { categoryImages, ...rest } = bodyData;
    const updatedImage = categoryImages.map((item) =>
      removePreviewBeforeUploadCall(item),
    );
    bodyData = { ...rest, categoryImages: updatedImage };
    if (newAsset?.id) {
      editCategory({ id: newAsset?.id, body: bodyData });
    } else {
      createCategory({ body: bodyData });
    }
  });
  const handleClear = useCallback(() => {
    reset({});
    setValue('name', '');
    setValue('shortDescription', '');
    setValue('description', '');
    setValue('displayPriority', 0);
    setValue('categoryImages', []);
  }, [setValue, reset]);
  const handleClose = () => {
    setNewAsset(null);
    handleClear();
    setShow();
  };
  useEffect(() => {
    if (newAsset?.name) {
      setValue('name', newAsset?.name);
      setValue('shortDescription', newAsset?.shortDescription);
      setValue('description', newAsset?.description);
      setValue('displayPriority', newAsset?.displayPriority);
      setValue('categoryImages', newAsset?.categoryImages);
    } else {
      handleClear();
    }
  }, [newAsset]);
  const handleSuccessCallback = useCallback(() => {
    handleClose();
  }, []);
  const { isLoading: isLoadingCreate, data: createData } = useResponse({
    response: responseOfCreate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  const { isLoading: isLoadingUpdate, data } = useResponse({
    response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  useEffect(() => {
    if (createData) {
      setSaveClicked(createData?.toString());
    }
  }, [createData]);
  useEffect(() => {
    if (data) {
      setSaveClicked(data?.toString());
    }
  }, [data]);

  return (
    <Modal show={show} onHide={handleClose}>
      <Form onSubmit={onSubmitHandler}>
        <Modal.Header closeButton>
          <Modal.Title className="mb-0">
            {asset ? 'Update Category' : 'Create Category'}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Input
            label="Name"
            name="name"
            placeholder="Category Name"
            type="text"
            register={register}
            errors={errors}
            required={hasValidationRules('name', CREATE_CATEGORY)}
          />
          <Input
            label="Short description"
            name="shortDescription"
            placeholder="Short Description"
            type="text"
            register={register}
            errors={errors}
            required={hasValidationRules('shortDescription', CREATE_CATEGORY)}
          />
          <TextArea
            row={6}
            label="description"
            name="description"
            placeholder="Description"
            type="text"
            register={register}
            errors={errors}
            required={hasValidationRules('description', CREATE_CATEGORY)}
          />

          <Input
            label="Display Priority"
            name="displayPriority"
            placeholder="Display Priority"
            type="number"
            register={register}
            errors={errors}
            required={hasValidationRules('displayPriority', CREATE_CATEGORY)}
          />
          <Row>
            <CategoryImageUpload
              errors={errors}
              getValues={getValues}
              setImageData={setValue}
              name="categoryImages"
              imagesAvailable={newAsset?.categoryImages[0]}
              UploadCategory={UploadCategory.CATEGORY_IMAGE}
            />
          </Row>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="primary"
            className="modal-btn"
            type="submit"
            disabled={isLoadingUpdate || isLoadingCreate}
            onClick={onSubmitHandler}
          >
            {isLoadingUpdate || isLoadingCreate
              ? ButtonTexts.SAVING
              : ButtonTexts.SAVE}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default CategoryModal;
