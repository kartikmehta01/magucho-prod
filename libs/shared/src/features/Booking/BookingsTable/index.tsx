import {
  BookedAssetResp,
  BookingActions,
  BookingStatusChangeBody,
  BookingStatusMasterData,
} from '../types';
import {
  FilterPrefix,
  PaginationWithoutArgs,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import { getColumns, getIdFromStatus } from '../constant/static';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  useCancelBookingMutation,
  useDownloadAllBookingsReportCSVMutation,
  useGetAllBookingsMutation,
  useGetBookingMasterDataQuery,
  useUpdateBookingStatusMutation,
} from '@/service/bookingApi';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import ActionModal from './Modals/ActionModal';
import { ActionStateContext } from '@/components/Table/ActionContext';
import { BOOKING_ACTIONS_MODAL_CONTENT } from '../constant/message';
import { BookingListActionsContext } from './BookingActionContext';
import { BookingListActionsContextAdmin } from './BookingActionContextAdmin';
import { BookingTableHeaders } from './Column';
import { BookingTableHeadersAdmin } from './ColumnAdmin';
import CancelModalVendor from './Modals/CancelModalVendor';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import PaginationList from '@/features/pagination/components/PaginationList';
import { ROLES } from '@/features/authentication/types';
import { Table } from '@/components/Table';
import { showToast } from '@/toast';
import { useCreateCertificateMutation } from '@/service/certificateApi';
import usePagination from '@/features/pagination/hooks/usePagination';
import useResponse from 'hooks/useResponse';
import { usePathname, useSearchParams } from 'next/navigation';
import CustomerFeedbackModal from './Modals/CustomerFeedbackModal';
import BookingNotCompletedReasonModal from './Modals/BookingNotCompletedReasonModal';
import AssignMentorModal from './Modals/AssignMentorModal';
import { Button } from '@/React-Bootstrap';
import CreateManualBookingModal from './Modals/CreateBookingModal/CreateManualBookingModal';
import UpdateInventoryModal from './Modals/UpdateInventoryModal';
import DownloadReportsModal from './Modals/DownloadReportsModal';

interface IBookingTable {
  role: ROLES;
  assetId?: string;
  removeHeaderKey?: string[];
}

const BookingTable = ({ role, assetId, removeHeaderKey }: IBookingTable) => {
  const [getAllBookings, response] = useGetAllBookingsMutation();
  const [downloadAllBookingsReportCSV, responseDownloadAllBookingsReportCSV] = useDownloadAllBookingsReportCSVMutation();
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [pendingAction, setPendingAction] = useState<BookingActions>(
    BookingActions.NONE,
  );
  const [bookingItem, setBookingItem] = useState<BookedAssetResp>();
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});
  const params = useSearchParams();
  const currentUrl = usePathname();

  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackBookingId, setFeedbackBookingId] = useState('');
  const [isCompletedFeedback, setIsCompletedFeedback] = useState(true);
  const [showAssignMentorModal, setShowAssignMentorModal] = useState(false);
  const [assignMentorBooking, setAssignMentorBooking] = useState<BookedAssetResp>();
  const [showUpdateInventoryModal, setShowUpdateInventoryModal] = useState(false);
  const [updateInventoryBooking, setUpdateInventoryBooking] = useState<BookedAssetResp>();
  const [showCreateManualBookingModal, setShowCreateManualBookingModal] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  const onSortChange = useCallback(
    (name: keyof BookedAssetResp, order: SortOrder) => {
      if (order === SortOrder.none) {
        setSortTableFilter({});
        return;
      }
      setSortTableFilter({ [name]: order });
    },
    [],
  );

  useEffect(() => {
    let wheretoadd: any = {};
    if (assetId) {
      wheretoadd.assetId = assetId;
    }
    if (params.get('scheduleId')) {
      wheretoadd.scheduleId = params.get('scheduleId');
    }
    if (params.get('slotId')) {
      wheretoadd.slotId = params.get('slotId');
    }
    if (currentUrl.includes('products')) {
      wheretoadd.productId = assetId;
    }
    if (role === ROLES.mentor) {
      wheretoadd.mentorId = assetId;
    }
    if (Object.keys(wheretoadd).length > 0) {
      setFilterValue(wheretoadd);
    } else {
      setFilterValue({});
    }
  }, [assetId, params]);

  const onFilterChange = useCallback(
    (name: keyof BookedAssetResp, val: string) => {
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
      url: APIS_ENDPOINTS.bookings,
      wantDataOnly: false,
      limit: 30,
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
      case BookingActions.NONE:
        break;
      case BookingActions.STARTED:
        setTitle(BOOKING_ACTIONS_MODAL_CONTENT.STARTED.title);
        setContent(BOOKING_ACTIONS_MODAL_CONTENT.STARTED.content);
        break;
      case BookingActions.COMPLETED:
        setTitle(BOOKING_ACTIONS_MODAL_CONTENT.COMPLETED.title);
        setContent(BOOKING_ACTIONS_MODAL_CONTENT.COMPLETED.content);
        break;
      case BookingActions.CANCELLED:
        setTitle(BOOKING_ACTIONS_MODAL_CONTENT.CANCELLED.title);
        setContent(BOOKING_ACTIONS_MODAL_CONTENT.CANCELLED.content);
        break;
      case BookingActions.GENERATE_CERTIFICATE:
        setTitle(BOOKING_ACTIONS_MODAL_CONTENT.GENERATE_CERTIFICATE.title);
        setContent(BOOKING_ACTIONS_MODAL_CONTENT.GENERATE_CERTIFICATE.content);
        break;
      default:
        break;
    }
  };
  const { data: masterData } = useGetBookingMasterDataQuery({});

  const [updateBookingStatus, responseUpdateBooking] =
    useUpdateBookingStatusMutation();
  const [cancelBooking, responseBookingCancel] = useCancelBookingMutation();

  const [generateCertificate, responseCertificate] =
    useCreateCertificateMutation();

  const handleStatusUpdateCallback = useCallback(() => {
    getAllBookings(filterArgs);
    setPendingAction(BookingActions.NONE);
  }, [filterArgs]);

  const { isLoading: isLoadingUpdateBooking } = useResponse({
    response: responseUpdateBooking,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleStatusUpdateCallback,
  });

  const { isLoading: isLoadingCancelBooking } = useResponse({
    response: responseBookingCancel,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleStatusUpdateCallback,
  });

  const { isLoading: isLoadingGenerateCertifcate } = useResponse({
    response: responseCertificate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleStatusUpdateCallback,
  });

  const handlePendingAction = useCallback(
    (bookingStatusBody: BookingStatusChangeBody): void => {
      switch (pendingAction) {
        case BookingActions.STARTED:
          updateBookingStatus({
            id: bookingItem?.id,
            bookingStatusId: getIdFromStatus(
              masterData as BookingStatusMasterData[],
              pendingAction,
            ),
            remarks: bookingStatusBody?.remarks,
            notify: bookingStatusBody?.notify ?? false,
          });
          break;
        case BookingActions.COMPLETED:
          updateBookingStatus({
            id: bookingItem?.id,
            bookingStatusId: getIdFromStatus(
              masterData as BookingStatusMasterData[],
              pendingAction,
            ),
            remarks: bookingStatusBody?.remarks,
            notify: bookingStatusBody?.notify ?? false,
          });
          break;
        case BookingActions.CANCELLED:
          if (bookingStatusBody && bookingItem && bookingItem?.id)
            cancelBooking({ ...bookingStatusBody, id: bookingItem.id });
          break;
        case BookingActions.GENERATE_CERTIFICATE:
          if (bookingStatusBody && bookingItem && bookingItem?.id)
            generateCertificate({
              isPublic: true,
              isDownloadable: true,
              bookingId: bookingItem.id,
              remarks: bookingStatusBody?.remarks,
              fullName: bookingStatusBody?.fullName,
            });
          break;
        default:
          break;
      }
    },
    [pendingAction],
  );

  const handleAction = useCallback(
    (action: BookingActions, booking: BookedAssetResp): void => {
      if (action === BookingActions.MARK_AS_COMPLETED ||
        action === BookingActions.MARK_AS_NOT_COMPLETED) {
        setFeedbackBookingId(booking.id);
        setIsCompletedFeedback(action === BookingActions.MARK_AS_COMPLETED);
        setShowFeedbackModal(true);
      } else if (action === BookingActions.ASSIGN_MENTOR) {
        setAssignMentorBooking(booking);
        setShowAssignMentorModal(true);
      } else if (action === BookingActions.UPDATE_INVENTORY) {
        setUpdateInventoryBooking(booking);
        setShowUpdateInventoryModal(true);
      } else if (action === BookingActions.MODIFY_BOOKING) {
        const BaseURL = String(process.env.NEXT_PUBLIC_APP_URL);
        const url = `${BaseURL}/mahindra-wonder-on-wheels/booking/contact-form/booking-details?bookingNo=${booking.bookingNumber}`;

        window.open(url, '_blank');

      } else {
        setPendingAction(action);
        setBookingItem(booking);
        handleDetails(action);
      }
    },
    [],
  );

  const handleFeedbackSubmit = async (data: any) => {
    // Handle the feedback submission here
    // You'll need to create an API endpoint and mutation for this
    try {
      // Submit feedback
      // Update booking status
      setShowFeedbackModal(false);
      // Refresh table
      getAllBookings(filterArgs);
    } catch (error) {
      // Handle error
    }
  };

  const closeModal = useCallback(
    (): void => setPendingAction(BookingActions.NONE),
    [],
  );

  const { pageInfo, setPageInfo, setFuncArgs, jump, prev, next } =
    usePagination<PaginationWithoutArgs>(getAllBookings, filterArgs);

  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error.data.message, 'error');
      }
    }

    if (response.isSuccess) {
      setPageInfo(response.data.pageInfo);
    }
  }, [response]);

  const handleDownloadReport = async (endpoint: string, type: string) => {
    try {
      const data = await downloadAllBookingsReportCSV({
        ...filterArgs,
        url: endpoint,
      });

      if ('data' in data && 'data' in data.data) {
        const responseData = data.data.data;

        if (responseData?.data && (type === "bookings" || type === "combined")) {
          const blob = new Blob([responseData.data], { type: 'text/csv' });
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.setAttribute('download', responseData.filename || 'report.csv');
          document.body.appendChild(link);
          link.click();
          link.remove();
          window.URL.revokeObjectURL(url);
        }

        // Handle drive experiences report if available
        if (responseData?.driveExperiences?.data && type === "driveExperiences") {
          const driveExpBlob = new Blob([responseData.driveExperiences.data], { type: 'text/csv' });
          const driveExpUrl = window.URL.createObjectURL(driveExpBlob);
          const driveExpLink = document.createElement('a');
          driveExpLink.href = driveExpUrl;
          driveExpLink.setAttribute('download', responseData.driveExperiences.filename || 'drive-experiences.csv');
          document.body.appendChild(driveExpLink);
          driveExpLink.click();
          driveExpLink.remove();
          window.URL.revokeObjectURL(driveExpUrl);
        }
      }
    } catch (error) {
      console.error('Error downloading report:', error);
      showToast('Failed to download report', 'error');
    }
  };

  return (
    <>
      <ActionStateContext.Provider
        value={
          role === ROLES.admin
            ? new BookingListActionsContextAdmin()
            : new BookingListActionsContext()
        }
      >
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
          <Button
            className="modal-btn"
            variant="primary"
            onClick={() => {
              setShowCreateManualBookingModal(true);
            }}
          >
            Create Manual Booking
          </Button>
          <Button
            className="modal-btn"
            variant="primary"
            onClick={() => setShowDownloadModal(true)}
          >
            Download Reports
          </Button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <Table
            onSortChange={onSortChange}
            onFilterChange={onFilterChange}
            sortFilter={sortTableFilter}
            appliedfilters={ConvertToFiltersType(filterValue)}
            columns={getColumns(
              role,
              removeHeaderKey,
              BookingTableHeadersAdmin,
              BookingTableHeaders,
            )}
            isLoading={response.isLoading}
            rows={response?.data?.data as BookedAssetResp[]}
            onAction={handleAction}
          />
        </div>
      </ActionStateContext.Provider>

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
      <CancelModalVendor
        isLoading={isLoadingCancelBooking}
        title={title}
        content={content}
        open={pendingAction === BookingActions.CANCELLED}
        setBookingStatusBody={handlePendingAction}
        closeModal={closeModal}
        bookingAmount={bookingItem?.total}
      />
      <ActionModal
        setBookingStatusBody={handlePendingAction}
        isLoading={isLoadingUpdateBooking || isLoadingGenerateCertifcate}
        title={title}
        content={content}
        pendingAction={pendingAction}
        closeModal={closeModal}
        open={
          pendingAction === BookingActions.COMPLETED ||
          pendingAction === BookingActions.STARTED ||
          pendingAction === BookingActions.GENERATE_CERTIFICATE
        }
        isCertificateModal={
          pendingAction === BookingActions.GENERATE_CERTIFICATE
        }
      />
      <CustomerFeedbackModal
        show={showFeedbackModal && isCompletedFeedback}
        onHide={() => setShowFeedbackModal(false)}
        bookingId={feedbackBookingId}
        isCompleted={isCompletedFeedback}
        updateRefetch={handleStatusUpdateCallback}
      />
      {assignMentorBooking && (
        <AssignMentorModal
          show={showAssignMentorModal}
          onHide={() => setShowAssignMentorModal(false)}
          booking={assignMentorBooking}
          updateRefetch={handleStatusUpdateCallback}
        />
      )}
      {updateInventoryBooking && (
        <UpdateInventoryModal
          show={showUpdateInventoryModal}
          onHide={() => setShowUpdateInventoryModal(false)}
          booking={updateInventoryBooking}
          updateRefetch={handleStatusUpdateCallback}
        />
      )}
      <BookingNotCompletedReasonModal
        show={showFeedbackModal && !isCompletedFeedback}
        onHide={() => setShowFeedbackModal(false)}
        bookingId={feedbackBookingId}
        updateRefetch={handleStatusUpdateCallback}
      />
      <CreateManualBookingModal
        show={showCreateManualBookingModal}
        onHide={() => setShowCreateManualBookingModal(false)}
        updateRefetch={handleStatusUpdateCallback}
      />
      <DownloadReportsModal
        show={showDownloadModal}
        onHide={() => setShowDownloadModal(false)}
        downloadReport={handleDownloadReport}
      />
    </>
  );
};

export default BookingTable;
