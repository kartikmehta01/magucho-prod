import { Dispatch, SetStateAction, useCallback } from 'react';
import {
  useCreateFaqOfCategoryMutation,
  useEditFaqOfCategoryMutation,
  useGetAllCategoriesOfFaqMutation,
} from '@/service/faqApi';

import Button from 'react-bootstrap/Button';
import { CREATE_FAQ } from '../../constant/faq.validation';
import { FaqType } from '../../types';
import Input from '@/elements/Input';
import Modal from 'react-bootstrap/Modal';
import Select, { OptionsProps } from '@/elements/Select';
import TextArea from '@/elements/TextArea';
import { areJsonObjectsEqual } from '../../constant/helper';
import { hasValidationRules } from 'lib/helper/functional';
import { showToast } from '@/toast';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import useResponse from 'hooks/useResponse';
import { ButtonTexts } from 'constants/static';

type FaqCreateUpdateModalProps = {
  setSaveClicked: Dispatch<SetStateAction<boolean>>;
  asset?: FaqType;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  setCategoryOptions?: React.Dispatch<React.SetStateAction<OptionsProps[]>>;
  show: boolean;
};

function FaqCreateUpdateModal({
  setSaveClicked,
  asset,
  setShow,
  setCategoryOptions,
  show,
}: FaqCreateUpdateModalProps) {
  const [createFaqOfCategory, response] = useCreateFaqOfCategoryMutation();
  const [editFaqOfCategory, responseOfEdit] = useEditFaqOfCategoryMutation();
  const [getAllCategoriesOfFaq, responseOfGetCat] =
    useGetAllCategoriesOfFaqMutation();
  const [categories, setCategories] = useState<
    {
      value: string;
      label: string;
    }[]
  >();
  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_FAQ),
    shouldFocusError: true,
  });

  const onSubmitHandler = handleSubmit((bodyData) => {
    const selectedOne =
      categories && categories.find((item) => item.label === asset?.category);
    if (
      asset?.id &&
      !areJsonObjectsEqual(
        {
          title: asset.title,
          description: asset.description,
          categoryId: selectedOne?.value,
        },
        bodyData,
      )
    ) {
      editFaqOfCategory({ id: asset?.id, body: bodyData });
    } else if (!asset) {
      createFaqOfCategory({ body: bodyData });
    }
  });
  const handleClose = useCallback(() => {
    reset({});
    setShow(false);
  }, []);
  const handleClear = useCallback(() => {
    reset({});
    setValue('title', '');
    setValue('description', '');
    setValue('categoryId', '');
  }, [reset]);
  useEffect(() => {
    if (asset?.title) {
      setValue('title', asset?.title);
      setValue('description', asset?.description);
      if (categories) {
        const selectedOne = categories.find(
          (item) => item.label === asset?.category,
        );
        setValue('categoryId', selectedOne?.value);
      }
    } else {
      handleClear();
    }
  }, [asset]);
  const handleSuccessCallback = useCallback(() => {
    setSaveClicked(true);
    handleClose();
    reset({});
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
  const { data } = useResponse({
    response: responseOfGetCat,
    ShowErrorToast: true,
  });

  useEffect(() => {
    if (data) {
      const cat = data.map((item: any) => {
        return { value: item.id, label: item.name };
      });
      const optionWithName = data.map((item: any) => {
        return { value: item.name, label: item.name };
      });
      setCategoryOptions &&
        setCategoryOptions([
          { value: '', label: 'Select Category' },
          ...optionWithName,
        ]);
      const selectedCategory = cat.find(
        (item: any) => item.label === asset?.category,
      );
      setCategories(cat);
      if (asset?.category) {
        setValue('categoryId', selectedCategory?.value);
      }
    }
  }, [data]);

  useEffect(() => {
    getAllCategoriesOfFaq({});
  }, []);

  return (
    <div
      className="modal show"
      style={{ display: 'block', position: 'initial' }}
    >
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title className="mb-0">
            {asset?.title ? 'Update ' : 'New '} Faq
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Input
            label="Title"
            name="title"
            defaultValue={asset?.title}
            placeholder="Enter Title Here"
            type="text"
            register={register}
            errors={errors}
            required={hasValidationRules('title', CREATE_FAQ)}
          />
          <TextArea
            row={8}
            label="Description"
            defaultValue={asset?.description}
            name="description"
            placeholder="Enter Description Here"
            type="text"
            register={register}
            errors={errors}
            required={hasValidationRules('description', CREATE_FAQ)}
          />
          {categories && (
            <Select
              label="Category"
              name="categoryId"
              defaultValue={asset?.category}
              register={register}
              disabledOption=""
              errors={errors}
              options={
                categories && [
                  { value: '', label: 'Select Category' },
                  ...categories,
                ]
              }
              required={hasValidationRules('categoryId', CREATE_FAQ)}
            />
          )}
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
    </div>
  );
}

export default FaqCreateUpdateModal;
