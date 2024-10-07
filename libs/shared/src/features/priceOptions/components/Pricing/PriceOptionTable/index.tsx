'use client';

import { AssestTypes, PriceOptionResp } from '@/types';
import { Button, Container, Tooltip } from '@/React-Bootstrap';
import {
  PriceOptionPathEditAndDelete,
  PriceOptionPathGetAndPost,
  PriceOptiontManagementAction,
  commissionUrl,
} from '../../../types';
import {
  useDeletePriceOptionsMutation,
  useGetCommissionMutation,
  useGetPriceOptionsMutation,
} from '@/service/priceOptionApi';
import { useEffect, useState } from 'react';

import ConfirmationModal from '@/components/ConfirmationModal';
import DetailsCard from '@/components/DetailsCard';
import { PRICE_OPTION_CONTENT } from '@/features/priceOptions/constant/message';
import PreDefinedPricing from '../PreDefinedPricing';
import PriceOptionModal from '../../modals/PriceOptionModal';
import { PriceOptionTableHeaders } from './Column';
import { PriceOptionTableHeadersAdmin } from './ColumnForAdmin';
import { ROLES } from '@/features/authentication/types';
import React from 'react';
import { Table } from '@/components/Table';
import { showToast } from '@/toast';
import useResponse from 'hooks/useResponse';

export default function PriceOptionTable({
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
  const [listOfElements, setListOfElements] = useState<PriceOptionResp[]>([]);

  const [request, setRequest] = React.useState<PriceOptionResp | null>(null);
  const [pendingAction, setPendingAction] =
    React.useState<PriceOptiontManagementAction>(
      PriceOptiontManagementAction.NONE,
    );

  const [priceUrl, setPriceUrl] = useState('');
  const [priceDeleteUrl, setPriceDeleteUrl] = useState('');

  const [getPriceOptions, response] = useGetPriceOptionsMutation();
  const [saveClicked, setSaveClicked] = useState<boolean>(false);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [showEdit, setShowEdit] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [deletePriceOptions, responseOfDel] = useDeletePriceOptionsMutation();
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [getCommision, responseCommision] = useGetCommissionMutation();

  useEffect(() => {
    if (responseOfDel.isError) {
      if ('data' in responseOfDel.error) {
        showToast(responseOfDel.error.data.message, 'error');
        return;
      }
    }
    if (responseOfDel.isSuccess) {
      if ('message' in responseOfDel.data && responseOfDel.data.message) {
        showToast(responseOfDel.data.message, 'success');
      }
      setSaveClicked(true);
    }
  }, [responseOfDel]);

  useEffect(() => {
    if (priceUrl) {
      getPriceOptions({
        url: priceUrl,
      });
    }
  }, [priceUrl]);
  const { data: commissionData } = useResponse({
    response: responseCommision,
  });
  function getUrl(typeOfAsset: AssestTypes | string) {
    if (typeof typeOfAsset === 'string' && typeOfAsset in commissionUrl) {
      return commissionUrl[typeOfAsset as AssestTypes];
    }
  }
  useEffect(() => {
    const url = getUrl(typeOfAsset);
    if (url && assetId) {
      getCommision({ url, id: assetId });
    }
  }, [typeOfAsset, assetId]);

  useEffect(() => {
    if (priceUrl && saveClicked) {
      getPriceOptions({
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
        setListOfElements(response.data.data);
      }
    }
  }, [response]);

  useEffect(() => {
    const urlTemplateDelete = PriceOptionPathEditAndDelete[typeOfAsset];
    if (typeOfAsset === AssestTypes.PRODUCT) {
      setPriceDeleteUrl(urlTemplateDelete);
    } else if (typeOfAsset === AssestTypes.TRAINING) {
      setPriceDeleteUrl(urlTemplateDelete);
    } else if (typeOfAsset === AssestTypes.EXPERIENCE) {
      setPriceDeleteUrl(urlTemplateDelete);
    }
  }, [typeOfAsset]);

  const handleAction = React.useCallback(
    (action: PriceOptiontManagementAction, request: PriceOptionResp): void => {
      setPendingAction(action);
      setRequest(request);
      handleDetails(action);
    },
    [],
  );

  const handleDetails = (action: string) => {
    switch (action) {
      case PriceOptiontManagementAction.NONE:
        break;
      case PriceOptiontManagementAction.UPDATE:
        setShowEdit(true);
        break;
      case PriceOptiontManagementAction.DELETE:
        setTitle(PRICE_OPTION_CONTENT.DELETE.title);
        setContent(PRICE_OPTION_CONTENT.DELETE.content);
        break;
      default:
        break;
    }
  };

  const closeModal = React.useCallback(
    (): void => setPendingAction(PriceOptiontManagementAction.NONE),
    [],
  );
  const handlePendingAction = React.useCallback((): void => {
    switch (pendingAction) {
      case PriceOptiontManagementAction.NONE:
        break;
      case PriceOptiontManagementAction.DELETE:
        if (request?.isDefault === true) {
          showToast("Default Price Option can't be deleted", 'error');
          closeModal();
          return;
        }
        deletePriceOptions({
          url: priceDeleteUrl.replace('{id}', request?.id || ''),
        });
        break;
      default:
        break;
    }
    setPendingAction(PriceOptiontManagementAction.NONE);
  }, [pendingAction, request]);

  useEffect(() => {
    const urlTemplate = PriceOptionPathGetAndPost[typeOfAsset];
    if (assetId) {
      const url = urlTemplate && urlTemplate.replace('{id}', assetId || '');
      setPriceUrl(url);
    }
  }, [assetId]);
  const renderTooltip = (props: any) => (
    <Tooltip id="button-tooltip" {...props}>
      <p>
        From the set schedule, you can enable or disable the price option for a
        slot and update the price, which will apply only to that slot.
      </p>
      <ul className="type-bullet small-font my-3 pe-2">
        <li>Name: The title of the price option displayed to users.</li>
        <li>
          Description: A brief explanation of what this price option includes.
        </li>
        <li>Price (INR): The specific price set for this option.</li>
        <li>
          Default: Indicates whether this price option is selected by default
          for users.
        </li>
      </ul>
    </Tooltip>
  );

  return (
    <Container fluid className="product-table form-card">
      <DetailsCard
        heading="Define the Price Options for your :assetType"
        typeOfAsset={typeOfAsset}
        step2Text={`Define your price options by creating specific rates for groups like women or children. 
          Simply click "Create," and you'll be directed to a 
          form with fields to customize the price option`}
        step1Text="The admin will set the Minimum Price 
        (Price Options and Average Price cannot be set lower than this), 
        Maximum Price (Price Options and Average Price cannot be set higher than this),
        and Platform Commission (the fee per sale). Tax is chosen during :assetType creation along with Regular price."
        step1Heading={'Platform Restrictions:'}
        step2Heading="Price Options:"
        renderTooltipStep2={renderTooltip}
      />
      {role === ROLES.admin ? (
        <div className="box-with-bg flex-row refund-policy-row-flex">
          <h2 className="admin-section-title">Platform Restrictions</h2>
          <Button
            variant="primary"
            onClick={() => setIsSubmit(true)}
            className="me-0 modal-btn"
          >
            Save
          </Button>
        </div>
      ) : (
        assetId && (
          <>
            <div className="box-with-bg">
              <h2 className="admin-section-title">Platform Restrictions</h2>
            </div>
            <PriceOptionModal
              typeOfAsset={typeOfAsset}
              clickedId={assetId}
              setShow={setShowCreate}
              show={showCreate}
              setSaveClicked={setSaveClicked}
              role={role}
              minPrice={commissionData?.minPrice}
              maxPrice={commissionData?.maxPrice}
            />
          </>
        )
      )}
      {assetId && (
        <PreDefinedPricing
          role={role}
          isSubmit={isSubmit}
          typeOfAsset={typeOfAsset}
          handleIsSubmit={setIsSubmit}
          assetId={assetId}
        />
      )}

      <div className="box-with-bg flex-row refund-policy-row-flex">
        <h2 className="admin-section-title">Price Options</h2>
        {assetId && role === ROLES.vendor ? (
          <Button
            className="btn btn-primary me-0 modal-btn"
            onClick={() => setShowCreate(true)}
          >
            + Create
          </Button>
        ) : null}
      </div>

      <Table
        columns={
          role === ROLES.admin
            ? PriceOptionTableHeadersAdmin
            : PriceOptionTableHeaders
        }
        rows={listOfElements}
        onAction={handleAction}
      />

      <ConfirmationModal
        title={title}
        content={content}
        open={pendingAction === PriceOptiontManagementAction.DELETE}
        onClose={closeModal}
        onYes={handlePendingAction}
      />
      {pendingAction === PriceOptiontManagementAction.UPDATE && request && (
        <PriceOptionModal
          typeOfAsset={typeOfAsset}
          clickedId={assetId}
          asset={request}
          setShow={setShowEdit}
          show={showEdit}
          setSaveClicked={setSaveClicked}
          role={role}
          minPrice={commissionData?.minPrice}
          maxPrice={commissionData?.maxPrice}
        />
      )}
    </Container>
  );
}
