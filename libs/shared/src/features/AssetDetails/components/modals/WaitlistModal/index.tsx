import { Button, Modal } from '@/React-Bootstrap';
import { useEffect, useMemo, useState } from 'react';
import { WaitlistTableHeaders } from './WaitlistTable/Column';
import { Table } from '@/components/Table';
import { WaitlistResp } from '@/features/AssetDetails/types';
import { useGetFilteredWaitlistItemsMutation } from '@/service/waitlistApi';
import usePagination from '@/features/pagination/hooks/usePagination';
import { AssestTypes, AssetFilter, PageInfo } from '@/types';
import PaginationList from '@/features/pagination/components/PaginationList';
import useResponse from 'hooks/useResponse';
const WaitlistModal = ({
  show,
  handleClose,
  typeOfAsset,
  slotId,
}: {
  show: boolean;
  handleClose: () => void;
  typeOfAsset: AssestTypes | string;
  slotId: string;
}) => {
  const [waitListData, setWaitlistData] = useState<WaitlistResp[]>([]);

  const [responsePageIfo, setResponsePageIfo] = useState<PageInfo>();
  const [getTableWaitlist, response] = useGetFilteredWaitlistItemsMutation();
  const filterArgs = useMemo(() => {
    const defaultFilters = {
      pageSize: 7,
      page: 1,
      slotId,
      assetType: typeOfAsset,
    };
    return defaultFilters;
  }, [slotId, typeOfAsset]);
  const { setPageInfo, setFuncArgs, next, jump, prev } =
    usePagination<AssetFilter>(getTableWaitlist, filterArgs); // Pagination Hook returns
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);

  const { data, isLoading } = useResponse({
    response,
    ShowErrorToast: true,
    isResponseOnly: true,
  });
  useEffect(() => {
    if (data && data?.data?.data) {
      setPageInfo(data?.data.pageInfo);
      setResponsePageIfo(data?.data.pageInfo);
      setWaitlistData(data?.data?.data);
    }
  }, [data]);

  return (
    <Modal
      className="user-info-modal big-modal"
      show={show}
      onHide={handleClose}
      lg={10}
      centered
    >
      <Modal.Header className="waitlist-modal-header">
        <Modal.Title>Waitlist</Modal.Title>
        <Modal.Title>Total:{data?.data?.pageInfo?.totalCount ?? 0}</Modal.Title>
      </Modal.Header>

      <Modal.Body className="modal-body-height-waitlist">
        <Table
          isLoading={isLoading}
          columns={WaitlistTableHeaders()}
          rows={waitListData}
          scrollable={true}
        />
        {responsePageIfo?.totalCount &&
        responsePageIfo.currentPage &&
        responsePageIfo.totalPage > 1 ? (
          <PaginationList
            totalCount={responsePageIfo?.totalCount}
            limit={responsePageIfo?.limit}
            siblingCount={1}
            currentPage={responsePageIfo?.currentPage}
            totalPage={responsePageIfo.totalPage}
            onNext={next}
            onPageChange={jump}
            onPrev={prev}
          />
        ) : (
          <></>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" className="modal-btn" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default WaitlistModal;
