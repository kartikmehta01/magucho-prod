'use client';
import { Table } from '@/components/Table';
import {
  useAllBookingRefundRequestsMutation,
  useRefundRequestsActionMutation,
} from '@/service/bookingApi';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
  FilterPrefix,
  PaginationWithoutArgs,
} from '@/types';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import usePagination from '@/features/pagination/hooks/usePagination';
import PaginationList from '@/features/pagination/components/PaginationList';
import { APIS_ENDPOINTS } from 'constants/endpoints';
import { ActionStateContext } from '@/components/Table/ActionContext';
import useResponse from 'hooks/useResponse';
import { ROLES } from '@/features/authentication/types';
import {
  RefundRequestHistory,
  BookingRefundActions,
  BookingRefundBody,
} from '@/features/Booking/types';
import { BOOKING_REFUND_ACTIONS_MODAL_CONTENT } from '@/features/Booking/constant/message';
import { RefundRequestListActionsContext } from './RefundRequestContextProvider';
import { RefundRequestListActionsContextAdmin } from './RefundRequestContextAdmin';
import RefundActionModal from '../RefundActionModal';
import { RefundRequestTableHeaders } from './Column';
import { BookingRefundTableHeadersAdmin } from './AdminColumn';

const RefundRequestTable = ({ role }: { role: ROLES }) => {
  const [listOfRefundRequests, setListOfRefundRequests] = useState<
    RefundRequestHistory[] | undefined
  >([]);
  const [getAllRefundRequests, response] =
    useAllBookingRefundRequestsMutation();
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [pendingAction, setPendingAction] = useState<BookingRefundActions>(
    BookingRefundActions.NONE,
  );
  const [RefundItem, setRefundItem] = useState<RefundRequestHistory>();
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});
  const onSortChange = useCallback(
    (name: keyof RefundRequestHistory, order: SortOrder) => {
      if (order === SortOrder.none) {
        setSortTableFilter({});
        return;
      }
      setSortTableFilter({ [name]: order });
    },
    [],
  );

  const onFilterChange = useCallback(
    (name: keyof RefundRequestHistory, val: string) => {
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
    },
    [],
  );
  const filterArgs = useMemo(() => {
    return {
      url: APIS_ENDPOINTS.bookingsRefundRequest.ALL_REFUND_REQUESTS,
      wantDataOnly: false,
      limit: 10,
      page: 1,
      ...(Object.keys(filterValue).length && {
        where: JSON.stringify(filterValue),
      }),
      ...(Object.keys(sortTableFilter).length && {
        sort: JSON.stringify([sortTableFilter]),
      }),
    };
  }, [filterValue, sortTableFilter]);

  const handleDetails = (action: string) => {
    switch (action) {
      case BookingRefundActions.NONE:
        break;
      case BookingRefundActions.ISSUE_CLOSED_WITH_REFUND:
        setTitle(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.APPROVED.title);
        setContent(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.APPROVED.content);
        break;
      case BookingRefundActions.ISSUE_CLOSED:
        setTitle(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.REJECTED.title);
        setContent(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.REJECTED.content);
        break;
      case BookingRefundActions.DISPUTE_CLOSED:
        setTitle(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.CLOSED.title);
        setContent(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.CLOSED.content);
        break;
      case BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND:
        setTitle(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.CLOSED_WITH_REFUND.title);
        setContent(
          BOOKING_REFUND_ACTIONS_MODAL_CONTENT.CLOSED_WITH_REFUND.content,
        );
        break;
      default:
        break;
    }
  };

  const handleSuccess = useCallback(() => {
    getAllRefundRequests(filterArgs);
    setPendingAction(BookingRefundActions.NONE);
  }, [filterArgs, getAllRefundRequests]);

  const [refundAction, responseAction] = useRefundRequestsActionMutation();
  const { isLoading: updateLoading, isSuccess } = useResponse({
    response: responseAction,
    ShowSuccessToast: true,
    ShowErrorToast: true,
    handleSuccessCallback: handleSuccess,
  });

  const handlePendingAction = useCallback(
    (bookingRefundBody?: BookingRefundBody): void => {
      switch (pendingAction) {
        case BookingRefundActions.ISSUE_CLOSED_WITH_REFUND:
          refundAction({
            id: RefundItem?.id,
            message: bookingRefundBody?.message,
            percentageApproved: bookingRefundBody?.percentageApproved,
            status: pendingAction,
          });
          break;
        case BookingRefundActions.ISSUE_CLOSED:
          refundAction({
            id: RefundItem?.id,
            message: bookingRefundBody?.message,
            status: pendingAction,
          });
          break;
        case BookingRefundActions.DISPUTE_CLOSED:
          refundAction({
            id: RefundItem?.id,
            message: bookingRefundBody?.message,
            status: pendingAction,
          });
          break;
        case BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND:
          refundAction({
            id: RefundItem?.id,
            message: bookingRefundBody?.message,
            percentageApproved: bookingRefundBody?.percentageApproved,
            status: pendingAction,
          });
          break;
        default:
          break;
      }
    },
    [pendingAction],
  );

  const handleAction = useCallback(
    (action: BookingRefundActions, booking: RefundRequestHistory): void => {
      setPendingAction(action);
      setRefundItem(booking);
      handleDetails(action);
    },
    [],
  );
  const closeModal = useCallback(
    (): void => setPendingAction(BookingRefundActions.NONE),
    [],
  );

  const { pageInfo, setPageInfo, setFuncArgs, jump, prev, next } =
    usePagination<PaginationWithoutArgs>(getAllRefundRequests, filterArgs);

  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);

  const { data } = useResponse({
    response,
    ShowErrorToast: true,
    isResponseOnly: true,
  });

  useEffect(() => {
    if (data) {
      setPageInfo(data?.data?.pageInfo);
      setListOfRefundRequests(data?.data?.data);
    }
  }, [data]);

  return (
    <div>
      <div className="tab-content">
        {listOfRefundRequests && (
          <ActionStateContext.Provider
            value={
              role === ROLES.admin
                ? new RefundRequestListActionsContextAdmin()
                : new RefundRequestListActionsContext()
            }
          >
            <Table
              isLoading={response.isLoading}
              onSortChange={onSortChange}
              onFilterChange={onFilterChange}
              sortFilter={sortTableFilter}
              appliedfilters={ConvertToFiltersType(filterValue)}
              columns={
                role === ROLES.admin
                  ? BookingRefundTableHeadersAdmin
                  : RefundRequestTableHeaders
              }
              rows={listOfRefundRequests}
              onAction={handleAction}
            />
          </ActionStateContext.Provider>
        )}
        {pageInfo?.totalCount &&
        pageInfo.currentPage &&
        pageInfo.totalPage > 1 ? (
          <PaginationList
            totalCount={pageInfo?.totalCount}
            limit={pageInfo?.limit}
            siblingCount={1}
            currentPage={pageInfo?.currentPage}
            totalPage={pageInfo.totalPage}
            onNext={next}
            onPageChange={jump}
            onPrev={prev}
          />
        ) : (
          ''
        )}
        <RefundActionModal
          action={pendingAction}
          isSuccess={isSuccess}
          bookingAmount={Number(RefundItem?.bookingAmount)}
          bookingId={RefundItem?.bookingId as string}
          isApprovedModal={
            pendingAction === BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND ||
            pendingAction === BookingRefundActions.ISSUE_CLOSED_WITH_REFUND
              ? true
              : false
          }
          isLoading={updateLoading}
          role={role}
          setBookingRefundBody={handlePendingAction}
          title={title}
          content={content}
          closeModal={closeModal}
          open={
            pendingAction === BookingRefundActions.ISSUE_CLOSED ||
            pendingAction === BookingRefundActions.ISSUE_CLOSED_WITH_REFUND ||
            pendingAction === BookingRefundActions.DISPUTE_CLOSED ||
            pendingAction === BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND
          }
        />
      </div>
    </div>
  );
};

export default RefundRequestTable;
