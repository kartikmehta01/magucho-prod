import { Button, Form, Modal } from '@/React-Bootstrap';
import {
  FilterPrefix,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import {
  pathToAttributeApiMap,
  pathToCreateAttributeApiMap,
  pathToDeleteAttributeApiMap,
} from '@/features/rating/constant/static';
import { useCallback, useEffect, useState } from 'react';
import {
  useCreateAttributeMutation,
  useDeleteAttributeMutation,
  useGetRatingsAttributesMutation,
} from '@/service/ratingApi';

import { AttributesItem } from '@/features/rating/types';
import { ButtonTexts } from 'constants/static';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import Input from '@/elements/Input';
import { RATING_ATTRIBUTE_VALIDATION } from '@/features/rating/constant/validation';
import { Table } from '@/components/Table';
import { getAttributeHeaders } from './Column';
import { hasValidationRules } from 'lib/helper/functional';
import { showToast } from '@/toast';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { yupResolver } from '@hookform/resolvers/yup';

type RatingAttributesPropsType = {
  typeOfAsset: string;
};

export default function RatingAttributesTable({
  typeOfAsset,
}: RatingAttributesPropsType) {
  const [getRatingsAttributes, response] = useGetRatingsAttributesMutation();
  const [createAttribute, responseOfCreate] = useCreateAttributeMutation();
  const [deleteAttribute, responseOfDelete] = useDeleteAttributeMutation();
  const [createUrl, setCreateUrl] = useState<string>();
  const [deleteUrl, setDeleteUrl] = useState<string>();
  const [deleteId, setDeleteId] = useState<string>();
  const [deleteIdModal, setDeleteIdModal] = useState<boolean>(false);
  const [reFetch, SetReFetch] = useState<boolean>(true);
  const [showCreate, setShowCreate] = useState(false);
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});

  const onSortChange = (name: keyof AttributesItem, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };

  const onFilterChange = (name: keyof AttributesItem, val: string) => {
    setFilterValue((prevData) => {
      const updatedData = { ...prevData };
      if (
        (val === FilterPrefix || val === '') &&
        updatedData.hasOwnProperty(name)
      ) {
        delete updatedData[name];
      } else if (val === 'true' || val === 'false') {
        updatedData[name] = val === 'true' ? true : false;
      } else {
        updatedData[name] = val;
      }

      return updatedData;
    });
  };

  const handleClose = () => {
    setShowCreate(false);
  };

  useEffect(() => {
    if (typeOfAsset && reFetch) {
      const delUrl = pathToDeleteAttributeApiMap[typeOfAsset];
      const createUrl = pathToCreateAttributeApiMap[typeOfAsset];
      const getDataUrl = pathToAttributeApiMap[typeOfAsset];
      setCreateUrl(createUrl);
      setDeleteUrl(delUrl);
      getRatingsAttributes({ url: getDataUrl });
      SetReFetch(false);
    }
  }, [typeOfAsset, reFetch]);

  const deleteItem = () => {
    const urlTemplate = deleteUrl;
    const url = urlTemplate?.replace('{id}', deleteId || '');
    url && deleteAttribute({ url });
    return;
  };

  const showConfirmModal = (id: string) => {
    setDeleteId(id);
    setDeleteIdModal(true);
  };
  const [disabled, setDisabled] = useState<boolean>(false);
  const closeModal = () => {
    setDeleteIdModal(false);
  };

  const handleSuccessCallback = useCallback(() => {
    SetReFetch(true);
    handleClose();
    closeModal();
  }, []);

  const { isLoading: isLoadingDelete } = useResponse({
    response: responseOfDelete,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  const { isLoading, data } = useResponse({
    response,
    ShowErrorToast: true,
  });
  const { isLoading: isLoadingCreate } = useResponse({
    response: responseOfCreate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(RATING_ATTRIBUTE_VALIDATION),
    shouldFocusError: true,
  });
  const handleCreateButton = useCallback(() => {
    setDisabled(true);
    showToast('Maximum 5 Rating Attribute allowed at a time', 'error');
  }, []);

  const handleSubmitHandler = handleSubmit((bodyData) => {
    createUrl &&
      createAttribute({ url: createUrl, body: { label: bodyData?.name } });
    return;
  });

  return (
    <div className="position-relative">
      <div className="header-with-btn">
        <Button
          variant="primary"
          type="button"
          className="absolute-btn me-2"
          onClick={() => {
            if (data?.length >= 5) {
              handleCreateButton();
            }
            if (data?.length < 5) {
              reset({});
              setShowCreate(true);
            }
          }}
          disabled={disabled}
        >
          <span className="icon">+</span>
          Create
        </Button>
      </div>
      <Table
        isLoading={isLoading}
        columns={getAttributeHeaders(showConfirmModal)}
        rows={data ?? []}
        onSortChange={onSortChange}
        onFilterChange={onFilterChange}
        sortFilter={sortTableFilter}
        appliedfilters={ConvertToFiltersType(filterValue)}
      />
      <ConfirmationModal
        YesButtonText={
          isLoadingDelete ? ButtonTexts.DELETING : ButtonTexts.DELETE
        }
        disabled={isLoadingDelete}
        title="Delete Attribute"
        content="are you sure you want to delete?"
        open={deleteIdModal}
        onClose={closeModal}
        onYes={deleteItem}
      />
      <Modal
        show={showCreate}
        onHide={handleClose}
        className="rating-atr-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>Rating Attributes</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group
            onSubmit={handleSubmitHandler}
            className={`form-group mb-0`}
          >
            <Input
              register={register}
              name="name"
              errors={errors}
              type="text"
              label="New Attribute"
              placeholder="New Attribute"
              required={hasValidationRules('name', RATING_ATTRIBUTE_VALIDATION)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button
            disabled={isLoadingCreate}
            className="modal-btn me-0"
            onClick={handleSubmitHandler}
          >
            {isLoadingCreate ? ButtonTexts.CREATING : ButtonTexts.CREATE}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
