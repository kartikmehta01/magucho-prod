'use client';

import { ReferralResp } from '@/types';
import {
  SortByOrder,
  createAssetAPPURL,
  createAssetURL,
} from 'lib/helper/functional';
import { useCallback, useMemo, useState } from 'react';

import AssetInfoOld from '@/features/AssetDetails/components/Info/old_info_old';
import Link from 'next/link';
import { Modal } from 'react-bootstrap';
import { useGetAssetDetailsQuery } from '@/service/vendorApiServices/assetActionsManagement';

interface AssetNameRendererProps {
  item: ReferralResp;
}

export const AssetNameRenderer: React.FC<AssetNameRendererProps> = ({
  item,
}) => {
  const [modal, setModal] = useState(false);
  const { data } = useGetAssetDetailsQuery(
    {
      url: createAssetURL(item.assetType),
      slug: item?.assetId,
    },
    {
      skip: !modal,
    },
  );

  const assetData = useMemo(() => {
    if (data) {
      return {
        ...data,
        infoSections: SortByOrder(data.infoSections),
      };
    }
  }, [data]);

  const OnClick = useCallback(() => {
    if (item?.assetId && item.assetType) {
      setModal(true);
    }
  }, [item?.assetId && item.assetType]);

  const onClose = useCallback(() => {
    setModal(false);
  }, []);

  return (
    <>
      <p onClick={OnClick} className="link">
        {item.assetName}
      </p>
      {modal && (
        <Modal
          show={modal}
          onHide={onClose}
          size="xl"
          className="assset-details-modal-wrapper"
        >
          <Modal.Header closeButton>
            <Modal.Title className="mb-0">{item.assetName}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <AssetInfoOld assetData={assetData} isModal={true} />
            {assetData?.slug && (
              <Modal.Footer className="pb-0">
                <Link
                  className="modal-btn btn btn-primary"
                  href={createAssetAPPURL(item.assetType, assetData?.slug)}
                >
                  View full
                </Link>
              </Modal.Footer>
            )}
          </Modal.Body>
        </Modal>
      )}
    </>
  );
};
