'use client';

import { Button, Tooltip } from '@/React-Bootstrap';
import {
  SlotOptionManagementAction,
  SlotOptionPathEditAndDelete,
  SlotOptionPathGetAndPost,
  SlotOptionResp,
} from '../../types';
import { useCallback, useEffect, useState } from 'react';
import {
  useDeleteSlotOptionsMutation,
  useGetSlotOptionsMutation,
} from '@/service/slotsApi';

import { ActionStateContext } from '@/components/Table/ActionContext';
import { AssestTypes } from '@/types';
import ConfirmationModal from '@/components/ConfirmationModal';
import DetailsCard from '@/components/DetailsCard';
import { PRICE_OPTION_CONTENT } from '@/features/priceOptions/constant/message';
import { ROLES } from '@/features/authentication/types';
import React from 'react';
import SlotOptionModal from '../modals/SlotOptionModal';
import { SlotOptionTableHeaders } from './Column';
import { SlotTableContext } from './SlotsContext';
import { Table } from '@/components/Table';
import { getFilteredHeaders } from 'lib/helper/functional';
import { showToast } from '@/toast';
import useResponse from 'hooks/useResponse';

export default function SlotOptionTable({
  typeOfAsset,
  slug,
  role,
  assetId,
}: {
  typeOfAsset: string;
  slug: string;
  assetId: string;
  role: ROLES;
}) {
  const [request, setRequest] = React.useState<SlotOptionResp | null>(null);
  const [pendingAction, setPendingAction] =
    React.useState<SlotOptionManagementAction>(SlotOptionManagementAction.NONE);
  const [priceUrl, setPriceUrl] = useState('');
  const [priceDeleteUrl, setPriceDeleteUrl] = useState('');

  const [getSlotOptions, response] = useGetSlotOptionsMutation();
  const [saveClicked, setSaveClicked] = useState<boolean>(false);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [showEdit, setShowEdit] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [deleteSlotOptions, responseOfDel] = useDeleteSlotOptionsMutation();
  const handleDeleteSuccessCallback = useCallback(() => {
    setSaveClicked(true);
  }, []);
  useResponse({
    response: responseOfDel,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleDeleteSuccessCallback,
  });

  useEffect(() => {
    if (priceUrl) {
      getSlotOptions({
        url: priceUrl,
      });
    }
  }, [priceUrl]);

  useEffect(() => {
    if (priceUrl && saveClicked) {
      getSlotOptions({
        url: priceUrl,
      });
      setSaveClicked(false);
    }
  }, [saveClicked]);

  const { data } = useResponse({ response, ShowErrorToast: true });

  useEffect(() => {
    console.log('Total number of rows being rendered:', data?.length ?? 0);
  }, [data]);

  useEffect(() => {
    const urlTemplateDelete = SlotOptionPathEditAndDelete[typeOfAsset];
    if (typeOfAsset === AssestTypes.TRAINING) {
      setPriceDeleteUrl(urlTemplateDelete);
    } else if (typeOfAsset === AssestTypes.EXPERIENCE) {
      setPriceDeleteUrl(urlTemplateDelete);
    }
  }, [typeOfAsset]);

  const handleAction = React.useCallback(
    (action: SlotOptionManagementAction, request: SlotOptionResp): void => {
      setPendingAction(action);
      setRequest(request);
      handleDetails(action);
    },
    [],
  );

  const handleDetails = (action: string) => {
    switch (action) {
      case SlotOptionManagementAction.NONE:
        break;
      case SlotOptionManagementAction.UPDATE:
        setShowEdit(true);
        break;
      case SlotOptionManagementAction.DELETE:
        setTitle(PRICE_OPTION_CONTENT.DELETE.title);
        setContent(PRICE_OPTION_CONTENT.DELETE.content);
        break;
      default:
        break;
    }
  };

  const closeModal = React.useCallback(
    (): void => setPendingAction(SlotOptionManagementAction.NONE),
    [],
  );
  const handlePendingAction = React.useCallback((): void => {
    switch (pendingAction) {
      case SlotOptionManagementAction.NONE:
        break;
      case SlotOptionManagementAction.DELETE:
        if (request?.isDefault === true) {
          showToast("Default Slot can't be deleted", 'error');
          closeModal();
          return;
        }
        deleteSlotOptions({
          url: priceDeleteUrl.replace('{slotId}', request?.id || ''),
        });
        break;
      default:
        break;
    }
    setPendingAction(SlotOptionManagementAction.NONE);
  }, [pendingAction, request]);

  useEffect(() => {
    const urlTemplate = SlotOptionPathGetAndPost[typeOfAsset];
    if (assetId) {
      const url =
        urlTemplate && urlTemplate.replace('{assetId}', assetId || '');
      setPriceUrl(url);
    }
  }, [assetId]);
  const renderTooltip = (props: any): React.ReactNode => (
    <Tooltip id="button-tooltip" {...props}>
      <ul className="type-bullet small-font my-3 pe-2">
        <ul className="type-bullet small-font my-3 pe-2">
          <li>
            Start Time: The beginning time of each slot within your{' '}
            {typeOfAsset}.
          </li>
          <li>
            End Time: The concluding time of each slot within your {typeOfAsset}
            .
          </li>
          <li>
            Quantity: The number of available slots or participants for each
            time slot.
          </li>
          <li>Name: A label or title assigned to each time slot.</li>
          <li>
            Is All Day: Indicates whether the slot spans the entire day or is
            limited to specific times.Come by default false in case of custom
            slot and you can't edit this.
          </li>
        </ul>
      </ul>
    </Tooltip>
  );
  return (
    <div className="form-card">
      <DetailsCard
        heading={'Define the slot options for your :assetType'}
        typeOfAsset={typeOfAsset}
        renderTooltipStep1={renderTooltip}
        step1Text={`Start by configuring the Slot Options for your :assetType. 
          The "Any Time" slot is the default, covering the entire day. 
          To add custom slots like 5-7 PM or 9-11 PM, click "Create." 
          If custom slots are added, the "Any Time" slot will be replaced; 
          otherwise, it will remain the default option.`}
        step1Heading="Slot Options:"
      />
      <div className="box-with-bg flex-row refund-policy-row-flex">
        <h2 className="admin-section-title">Slot Options</h2>
        {assetId && role === ROLES.vendor ? (
          <Button
            className="btn btn-primary me-0 modal-btn"
            onClick={() => setShowCreate(true)}
          >
            + Add Slot
          </Button>
        ) : null}
      </div>
      <div
        className="modal show"
        style={{ display: 'block', position: 'initial' }}
      >
        {assetId && role === ROLES.vendor && (
          <SlotOptionModal
            typeOfAsset={typeOfAsset}
            clickedId={assetId}
            setShow={setShowCreate}
            show={showCreate}
            onClose={() => {
              closeModal();
              setShowCreate(false);
            }}
            setSaveClicked={setSaveClicked}
            role={role}
          />
        )}
      </div>
      <ActionStateContext.Provider value={new SlotTableContext()}>
        <Table
          columns={getFilteredHeaders({
            headers: SlotOptionTableHeaders,
            filterKey: role === ROLES.admin ? ['id'] : [],
          })}
          rows={data?.slice(0, -1) ?? []}
          onAction={handleAction}
          noDataMessage="Looks like you haven’t added a time slot yet. Please specify the time, if this isn't a full-day event."
        />
      </ActionStateContext.Provider>

      <ConfirmationModal
        title={title}
        content={content}
        open={pendingAction === SlotOptionManagementAction.DELETE}
        onClose={closeModal}
        onYes={handlePendingAction}
      />
      {pendingAction === SlotOptionManagementAction.UPDATE &&
        request &&
        showEdit && (
          <SlotOptionModal
            typeOfAsset={typeOfAsset}
            clickedId={assetId}
            optionItem={request}
            setShow={setShowEdit}
            onClose={() => {
              closeModal();
              setShowEdit(false);
            }}
            show={showEdit}
            setSaveClicked={setSaveClicked}
            role={role}
          />
        )}
    </div>
  );
}
