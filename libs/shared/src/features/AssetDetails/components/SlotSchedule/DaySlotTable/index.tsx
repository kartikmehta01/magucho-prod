'use client';

import {
  DaySchedulePathUrl,
  DaySlotManagementAction,
  DaySlotOptionResp,
  DaySlotScheduleResp,
  DayStatus,
  ScheduledSlotPathUrl,
} from '../../../types';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import {
  useEditDaySlotOptionMutation,
  useEditDaySlotScheduleMutation,
  useGetDaySlotOptionMutation,
} from '@/service/assetScheduleApi';
import { useEffect, useState } from 'react';

import { ActionStateContext } from '@/components/Table/ActionContext';
import { AssestTypes } from '@/types';
import ConfirmationModal from '@/components/ConfirmationModal';
import { DaySlotOptionTableHeaders } from './Column';
import LoadingSpinner from '@/components/LoadingSpinner';
import { ROLES } from '@/features/authentication/types';
import React from 'react';
import { SCHEDULE_CONTENT } from '@/features/priceOptions/constant/message';
import ScheduleSlotModal from '../../modals/ScheduleSlotModal.tsx';
import { SlotActionContext } from './SlotActionContext';
import { Table } from '@/components/Table';
import { getFilteredHeaders } from 'lib/helper/functional';
import { setPageLoader } from '@/segments/loading.Slice';
import { showToast } from '@/toast';
import WaitlistModal from '../../modals/WaitlistModal';

export const SCHEDULE_DISABLE = 'SCHEDULE_DISABLE';

export default function DaySlotTable({
  typeOfAsset,
  role,
  id,
  assetId,
  hideActions,
  minPrice,
  maxPrice,
  selectedDateString,
}: {
  typeOfAsset: string;
  role: ROLES;
  id?: string;
  assetId: string;
  hideActions: boolean;
  minPrice?: number;
  maxPrice?: number;
  selectedDateString: string;
}) {
  const [listOfElements, setListOfElements] = useState<DaySlotOptionResp[]>([]);
  const [request, setRequest] = React.useState<DaySlotOptionResp | null>(null);
  const [pendingAction, setPendingAction] =
    React.useState<DaySlotManagementAction>(DaySlotManagementAction.NONE);
  const [priceUrl, setPriceUrl] = useState('');
  const [getDaySlotOption, response] = useGetDaySlotOptionMutation();
  const [saveClicked, setSaveClicked] = useState<boolean>(false);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const [showEdit, setShowEdit] = useState(false);
  const [editDaySlotSchedule, responseOfEdit] =
    useEditDaySlotScheduleMutation();
  const [slotUrl, setSlotUrl] = useState<string>('');
  const dispatch = useAppDispatch();
  const [currentData, setCurrentData] = useState<DaySlotScheduleResp>();
  const [showDisableModal, setShowDisableModal] = useState<boolean>(false);
  const [editDaySlotOption, editScheduleResponse] =
    useEditDaySlotOptionMutation();

  useEffect(() => {
    if (
      typeOfAsset &&
      typeOfAsset !== AssestTypes.PRODUCT &&
      (role === ROLES.vendor || role === ROLES.admin)
    ) {
      if (id) {
        let url = DaySchedulePathUrl[typeOfAsset];
        url = url.replace('{id}', id);
        setSlotUrl(url);
      }
    }
  }, [typeOfAsset, assetId, id, assetId]);

  useEffect(() => {
    if (priceUrl) {
      getDaySlotOption({
        url: priceUrl,
      });
    }
  }, [priceUrl]);

  useEffect(() => {
    if (priceUrl && saveClicked) {
      getDaySlotOption({
        url: priceUrl,
      });
      setSaveClicked(false);
    }
  }, [saveClicked]);

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error.data.message, 'error');
        return;
      }
    }
    if (response.isSuccess) {
      if ('data' in response.data && response.data.data) {
        setCurrentData(response.data.data);
        setListOfElements(response.data.data.scheduledSlots);
        dispatch(setPageLoader(false));
      }
    }
  }, [response]);

  useEffect(() => {
    let slotUrlTemplate = DaySchedulePathUrl[typeOfAsset];
    if (id) {
      slotUrlTemplate = slotUrlTemplate.replace('{id}', id);
      setPriceUrl(slotUrlTemplate);
    }
  }, [id]);

  const handleAction = React.useCallback(
    (action: DaySlotManagementAction, request: DaySlotOptionResp): void => {
      setPendingAction(action);
      setRequest(request);
      handleDetails(action);
    },
    [],
  );

  const handleDetails = (action: string) => {
    switch (action) {
      case DaySlotManagementAction.NONE:
        break;
      case DaySlotManagementAction.UPDATE:
        setShowEdit(true);
        break;
      case DaySlotManagementAction.DISABLE:
        setTitle(SCHEDULE_CONTENT.DISABLE.title);
        setContent(SCHEDULE_CONTENT.DISABLE.content);
        break;
      case DaySlotManagementAction.ENABLE:
        setTitle(SCHEDULE_CONTENT.ENABLE.title);
        setContent(SCHEDULE_CONTENT.ENABLE.content);
        break;
      case DaySlotManagementAction.VIEW_WAITLIST:
        setTitle(SCHEDULE_CONTENT.WAITLIST.title);
        setContent(SCHEDULE_CONTENT.WAITLIST.content);
        break;
      case SCHEDULE_DISABLE:
        currentData &&
          setTitle(
            currentData?.status === DayStatus.AVAILABLE
              ? SCHEDULE_CONTENT.DISABLE.title
              : SCHEDULE_CONTENT.ENABLE.title,
          );
        currentData &&
          setContent(
            currentData?.status === DayStatus.AVAILABLE
              ? SCHEDULE_CONTENT.DISABLE.content
              : SCHEDULE_CONTENT.ENABLE.content,
          );
        currentData && setShowDisableModal(true);
        break;
      default:
        break;
    }
  };

  const closeModal = React.useCallback((): void => {
    setPendingAction(DaySlotManagementAction.NONE);
    setShowDisableModal(false);
  }, []);
  const handlePendingAction = React.useCallback((): void => {
    switch (pendingAction) {
      case DaySlotManagementAction.NONE:
        break;
      case DaySlotManagementAction.DISABLE:
        if (request && request.id) {
          const urlDayTemplate = ScheduledSlotPathUrl[typeOfAsset];
          const url =
            urlDayTemplate && urlDayTemplate.replace('{id}', request?.id);
          editDaySlotOption({
            url,
            body: {
              status: DayStatus.NOT_AVAILABLE,
            },
          });
        }
        break;
      case DaySlotManagementAction.ENABLE:
        if (request && request.id) {
          const urlDayTemplate = ScheduledSlotPathUrl[typeOfAsset];
          const url =
            urlDayTemplate && urlDayTemplate.replace('{id}', request?.id);
          editDaySlotOption({
            url,
            body: {
              status: DayStatus.AVAILABLE,
            },
          });
        }
        break;
      default:
        break;
    }
    setPendingAction(DaySlotManagementAction.NONE);
  }, [pendingAction, request]);

  const changeStatus = () => {
    slotUrl &&
      currentData &&
      editDaySlotSchedule({
        url: slotUrl,
        body: {
          status:
            currentData.status === DayStatus.AVAILABLE
              ? DayStatus.NOT_AVAILABLE
              : DayStatus.AVAILABLE,
        },
      });
    setShowDisableModal(true);
  };

  useEffect(() => {
    if (responseOfEdit.isError) {
      if ('data' in responseOfEdit.error) {
        showToast(responseOfEdit.error.data.message, 'error');
        return;
      }
    }
    if (responseOfEdit.isSuccess) {
      if (responseOfEdit.data.message) {
        // dispatch(setPageLoader(false));
        setSaveClicked(true);
        setShowDisableModal(false);
        showToast(responseOfEdit.data.message, 'success');
      }
    }
  }, [responseOfEdit]);

  useEffect(() => {
    if (editScheduleResponse.isError) {
      if ('data' in editScheduleResponse.error) {
        showToast(editScheduleResponse.error.data.message, 'error');
        return;
      }
    }
    if (editScheduleResponse.isSuccess) {
      if (editScheduleResponse.data.message) {
        // dispatch(setPageLoader(false));
        showToast(editScheduleResponse.data.message, 'success');
        setSaveClicked(true);
      }
    }
  }, [editScheduleResponse]);

  return (
    <ActionStateContext.Provider value={new SlotActionContext()}>
      <Table
        isLoading={response?.isLoading}
        columns={getFilteredHeaders({
          headers: DaySlotOptionTableHeaders(selectedDateString),
          filterKey: hideActions ? ['status', 'id'] : ['isDefault'],
        })}
        rows={listOfElements}
        onAction={handleAction}
        customClass="vendor-slot-table-schedule"
      />

      <ConfirmationModal
        title={title}
        content={content}
        open={
          pendingAction === DaySlotManagementAction.DISABLE ||
          pendingAction === DaySlotManagementAction.ENABLE ||
          showDisableModal
        }
        onClose={closeModal}
        onYes={showDisableModal ? changeStatus : handlePendingAction}
      />
      {typeOfAsset &&
        request?.id &&
        pendingAction === DaySlotManagementAction.VIEW_WAITLIST && (
          <WaitlistModal
            typeOfAsset={typeOfAsset}
            slotId={request.id}
            show={true}
            handleClose={closeModal}
          />
        )}
      {pendingAction === DaySlotManagementAction.UPDATE &&
        request &&
        assetId &&
        showEdit && (
          <ScheduleSlotModal
            minPrice={minPrice}
            maxPrice={maxPrice}
            typeOfAsset={typeOfAsset}
            assetId={assetId}
            optionItem={request}
            setShow={setShowEdit}
            onClose={() => {
              closeModal();
              setShowEdit(false);
            }}
            show={showEdit}
            setSaveClicked={setSaveClicked}
            role={role}
            dateId={request.id}
          />
        )}
    </ActionStateContext.Provider>
  );
}
