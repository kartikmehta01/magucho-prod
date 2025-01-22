import {
  BOOKING_DATE_RANGE_QUERY,
  BOOKING_DETAILS,
  BOOKING_GET_REFUND_BY_ID,
  BOOKING_GET_REFUND_DETAILS,
  BOOKING_REQUEST_HISTORY_TABLE,
} from 'constants/queryKey';
import { BasicRequestParmsWithId, Response } from '@/types';
import {
  BookedAssetHistory,
  BookedAssetResp,
  BookingCancelBody,
  BookingQuoteDetails,
  BookingRefundBody,
  BookingStatusChangeBody,
  BookingStatusMasterData,
  CancelProductExperienceFeedbackBody,
  CheckoutReqBody,
  IBookingDateRangeParms,
  IGetAllBookingsRequestParams,
  IRefundResp,
  RefundRequest,
  RefundRequestDetailsBody,
  RefundRequestHistory,
  RefundedPercentageType,
  SubmitProductExperienceFeedbackBody,
  CreateManualBookingDto,
} from '@/features/Booking/types';
import {
  createGetRequest,
  createPostRequest,
  transformResponse,
} from 'lib/helper/api.helper';

import { APIS_ENDPOINTS } from '@/constants';
import { DeleteKey } from './vendorApiServices/assestManagement';
import { baseQuery } from '.';
import { buildUrlWithFilters } from 'lib/helper/functional';
import { createApi } from '@reduxjs/toolkit/query/react';

export const bookingAPI = createApi({
  reducerPath: 'Booking',
  baseQuery,
  tagTypes: [
    BOOKING_DETAILS,
    BOOKING_GET_REFUND_BY_ID,
    BOOKING_REQUEST_HISTORY_TABLE,
    BOOKING_DATE_RANGE_QUERY,
    BOOKING_GET_REFUND_DETAILS,
  ],
  endpoints: (builder) => ({
    assetCheckout: builder.mutation<Response<unknown>, CheckoutReqBody>({
      query: createPostRequest({
        endpoint: APIS_ENDPOINTS.asset_checkout,
      }),
    }),
    getAllBookings: builder.mutation<
      Response<BookedAssetResp[]>,
      IGetAllBookingsRequestParams
    >({
      query: ({
        url,
        search,
        page,
        limit,
        where,
        sort,
        bookingDateRange,
        bookingStartDate,
        bookingEndDate,
        scheduleDateRange,
        scheduleEndDate,
        scheduleStartDate,
        status,
        assetType,
      }) => ({
        url: `${url}?${buildUrlWithFilters({
          search,
          page,
          limit,
          where,
          status,
          sort,
          scheduleDateRange,
          scheduleEndDate,
          scheduleStartDate,
          bookingDateRange,
          bookingStartDate,
          bookingEndDate,
          assetType,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    downloadAllBookingsReportCSV: builder.mutation<Response<{ 
      data: string; 
      filename: string; 
      driveExperiences: { data: string; filename: string } 
    }>, IGetAllBookingsRequestParams>({
      query: ({
        url,
        search,
        page,
        limit,
        where,
        sort,
        bookingDateRange,
        bookingStartDate,
        bookingEndDate,
        scheduleDateRange,
        scheduleEndDate,
        scheduleStartDate,
        status,
        assetType,
      }) => ({
        url: `${url}?${buildUrlWithFilters({
          search,
          page,
          limit,
          where,
          status,
          sort,
          scheduleDateRange,
          scheduleEndDate,
          scheduleStartDate,
          bookingDateRange,
          bookingStartDate,
          bookingEndDate,
          assetType,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    allBookingRefundRequests: builder.mutation<
      Response<RefundRequestHistory[]>,
      {
        search?: string;
        url?: string;
        page?: number;
        status?: string;
        limit?: number;
        where?: string;
        sort?: string;
      }
    >({
      query: ({ url, search, page, limit, where, sort }) => ({
        url: `${url}?${buildUrlWithFilters({
          search,
          page,
          limit,
          where,
          sort,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getAllRefunds: builder.mutation<
      Response<IRefundResp[]>,
      {
        search?: string;
        page?: number;
        limit?: number;
        where?: string;
        sort?: string;
      }
    >({
      query: (props) => ({
        url: `${APIS_ENDPOINTS.All_Refunds}?${buildUrlWithFilters({
          ...props,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    refundRetry: builder.mutation<
      Response<{ status: string }>,
      {
        id: string;
      }
    >({
      query: ({ id }) => ({
        url: APIS_ENDPOINTS.Refund_Retry.replace('{id}', id),
        method: 'PATCH',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getBookingDateRange: builder.query<IBookingDateRangeParms, {}>({
      query: createGetRequest({
        endpoint: APIS_ENDPOINTS.bookingDateRange,
      }),
      transformResponse: transformResponse,
      providesTags: [BOOKING_DATE_RANGE_QUERY],
    }),
    getBookingDetails: builder.query<BookedAssetResp, BasicRequestParmsWithId>({
      query: (props) =>
        createGetRequest({
          endpoint: `${APIS_ENDPOINTS.bookings}/:id`,
        })(props, { isReplaceableId: true }),
      transformResponse: transformResponse,
      providesTags: [BOOKING_DETAILS],
    }),
    getBookingHistory: builder.query<
      BookedAssetHistory[],
      BasicRequestParmsWithId
    >({
      query: (props) =>
        createGetRequest({
          endpoint: `${APIS_ENDPOINTS.bookingsHistory}`,
        })(props, { isReplaceableId: true }),
      transformResponse: transformResponse,
      providesTags: [BOOKING_REQUEST_HISTORY_TABLE],
    }),
    getBookingMasterData: builder.query<BookingStatusMasterData[], {}>({
      query: createGetRequest({
        endpoint: APIS_ENDPOINTS.bookingsMasterdata,
      }),
      transformResponse: transformResponse,
    }),
    updateBookingStatus: builder.mutation<Response<BookedAssetHistory[]>, {}>({
      query: (body: BookingStatusChangeBody) => ({
        url: `${APIS_ENDPOINTS.bookingsChangeStatus.replace(':id', body.id)}`,
        method: 'PATCH',
        body: DeleteKey(body, 'id'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      invalidatesTags: [BOOKING_DETAILS],
    }),
    bookingRefundRequest: builder.mutation<Response<BookedAssetHistory[]>, {}>({
      query: (body: BookingRefundBody) => ({
        url: `${APIS_ENDPOINTS.bookingsRefundRequest.CREATE.replace(
          ':id',
          body?.id as string,
        )}`,
        method: 'POST',
        body: DeleteKey(body, 'id'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      invalidatesTags: [
        BOOKING_GET_REFUND_DETAILS,
        BOOKING_GET_REFUND_BY_ID,
        BOOKING_DETAILS,
      ],
    }),
    refundRequestDetails: builder.query<
      Response<RefundRequest>,
      RefundRequestDetailsBody
    >({
      query: ({ id, bookingId }: { bookingId: string; id: string }) => ({
        url: `${APIS_ENDPOINTS.bookingsRefundRequest.REFUND_REQUEST_DETAILS.replace(
          ':bookingId',
          bookingId,
        ).replace(':id', id)}`,
        transformResponse: transformResponse,
        providesTags: [BOOKING_GET_REFUND_DETAILS],
      }),
    }),
    getrefundRequestsById: builder.query<
      RefundRequest,
      BasicRequestParmsWithId
    >({
      query: (props) =>
        createGetRequest({
          endpoint: `${APIS_ENDPOINTS.bookingsRefundRequest.REFUND_REQUEST_BOOKING_BY_ID}`,
        })(props, { isReplaceableId: true }),
      transformResponse: transformResponse,
      providesTags: [BOOKING_GET_REFUND_BY_ID],
    }),
    refundRequestsAction: builder.mutation<Response<RefundRequest>, {}>({
      query: (body: BookingRefundBody) => ({
        url: `${APIS_ENDPOINTS.bookingsRefundRequest.REFUND_REQUEST_ACTION.replace(
          ':id',
          body.id as string,
        )}`,
        method: 'PATCH',
        body: DeleteKey(body, 'id'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      invalidatesTags: [
        BOOKING_GET_REFUND_DETAILS,
        BOOKING_GET_REFUND_BY_ID,
        BOOKING_DETAILS,
      ],
    }),
    getBookingCancellationQuote: builder.mutation<
      Response<BookingQuoteDetails>,
      BasicRequestParmsWithId
    >({
      query: ({ id }) => ({
        url: `${APIS_ENDPOINTS.bookingsCancellationQuote.replace(':id', id)}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    cancelBooking: builder.mutation<
      Response<BookedAssetHistory[]>,
      BookingCancelBody
    >({
      query: (body) => ({
        url: `${APIS_ENDPOINTS.bookingsCancellation.replace(':id', body?.id)}`,
        method: 'PATCH',
        body: DeleteKey(body, 'id'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      invalidatesTags: [BOOKING_DETAILS],
    }),
    cancelBookingUser: builder.mutation<
      Response<BookedAssetHistory[]>,
      BasicRequestParmsWithId
    >({
      query: ({ id }) => ({
        url: `${APIS_ENDPOINTS.bookingsCancellationUser.replace(':id', id)}`,
        method: 'PATCH',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
      invalidatesTags: [BOOKING_DETAILS, BOOKING_GET_REFUND_DETAILS],
    }),
    cancelBookingUserBeforePayment: builder.mutation<
      Response<BookedAssetHistory[]>,
      BasicRequestParmsWithId
    >({
      query: ({ id }) => ({
        url: `${APIS_ENDPOINTS.bookingsCancellationUserBeforePayment.replace(
          ':id',
          id,
        )}`,
        method: 'PATCH',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    refundedPercentage: builder.query<Response<RefundedPercentageType>, {}>({
      query: ({ bookingId }: { bookingId: string; id: string }) => ({
        url: `${APIS_ENDPOINTS.bookingsRefundRequest.REFUNDED_PERCENTAGE.replace(
          ':bookingId',
          bookingId,
        )}`,
        transformResponse: transformResponse,
      }),
    }),
    submitProductExperienceFeedback: builder.mutation<Response<BookedAssetResp>, SubmitProductExperienceFeedbackBody>({
      query: (body) => ({
        url: `${APIS_ENDPOINTS.submitProductExperienceFeedback}`,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    cancelProductExperienceFeedback: builder.mutation<Response<BookedAssetResp>, CancelProductExperienceFeedbackBody>({
      query: (body) => ({
        url: `${APIS_ENDPOINTS.cancelProductExperienceFeedback.replace(':id', body.bookingId)}`,
        method: 'PATCH',
        body: DeleteKey(body, 'bookingId'),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    assignBookingToMentor: builder.mutation<Response<BookedAssetHistory[]>, { bookingId: string; mentorId: string }>({
      query: ({ bookingId, mentorId }) => ({
        url: `${APIS_ENDPOINTS.assignBookingToMentor.replace(':bookingId', bookingId)}?mentorId=${mentorId}`,
        method: 'PATCH',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    createManualBooking: builder.mutation<Response<BookedAssetResp>, CreateManualBookingDto>({
      query: (body) => ({
        url: APIS_ENDPOINTS.createManualBooking,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    updateInventoryInBooking: builder.mutation<
      any,
      {
        bookingNumber: string;
        vendorId: string;
        inventoryIdentifier: string;
        updateMentor: boolean;
      }
    >({
      query: ({ bookingNumber, vendorId, inventoryIdentifier, updateMentor }) => ({
        url: `${APIS_ENDPOINTS.updateInventoryInBooking.replace(':bookingNumber', bookingNumber)}`,
        method: 'PATCH',
        params: {
          inventoryIdentifier,
          updateMentor
        }
      }),
    }),
  }),
});

export const {
  useAssetCheckoutMutation,
  useGetAllBookingsMutation,
  useDownloadAllBookingsReportCSVMutation,
  useGetBookingDateRangeQuery,
  useGetBookingDetailsQuery,
  useGetBookingHistoryQuery,
  useCancelBookingMutation,
  useGetBookingCancellationQuoteMutation,
  useGetBookingMasterDataQuery,
  useUpdateBookingStatusMutation,
  useBookingRefundRequestMutation,
  useAllBookingRefundRequestsMutation,
  useRefundRequestDetailsQuery,
  useGetrefundRequestsByIdQuery,
  useGetAllRefundsMutation,
  useRefundRetryMutation,
  useRefundRequestsActionMutation,
  useCancelBookingUserMutation,
  useCancelBookingUserBeforePaymentMutation,
  useRefundedPercentageQuery,
  useSubmitProductExperienceFeedbackMutation,
  useCancelProductExperienceFeedbackMutation,
  useAssignBookingToMentorMutation,
  useCreateManualBookingMutation,
  useUpdateInventoryInBookingMutation,
} = bookingAPI;
