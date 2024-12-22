import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import { Response, TableFilterStoreType, User } from '@/types';
import { buildUrlWithFilters } from '../../lib/helper/functional';

interface InventoryItem {
  id: string;
  productId: string;
  productName: string;
  vendorId: string;
  vendorName: string;
  vendorEmail: string;
  identifier: string;
  availableFrom: Date;
  availableTo: Date;
  metadata?: Record<string, any>;
  status: VendorInventoryItemStatus;
  bookings: InventoryItemBooking[];
  createdAt: Date;
  updatedAt: Date;
  assignedMentorId: string;
  assignedMentor: User;
}

interface InventoryItemBooking {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    createdById: string;
    updatedById: string | null;
    inventoryItemId: string;
    startDate: Date;
    endDate: Date;
    bookingId: string | null;
}


export enum VendorInventoryItemStatus {
  AVAILABLE = 'AVAILABLE',
  UNAVAILABLE = 'UNAVAILABLE',
}

export const VendorInventoryAPI = createApi({
  reducerPath: 'VendorInventory',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    createInventoryItem: builder.mutation<InventoryItem, { productId: string; body: Omit<InventoryItem, 'id'> }>({
      query: ({ productId, body }) => ({
        url: `${APIS_ENDPOINTS.vendorInventory}/${productId}/items`,
        method: 'POST',
        body,
      }),
    }),

    getAllInventoryItems: builder.query<Response<InventoryItem[]>, { 
      filterValue?: TableFilterStoreType;
      limit?: number;
      page?: number;
      where?: string;
      sort?: string;
    }>({
      query: (args) => ({
        url: `${APIS_ENDPOINTS.vendorInventory}/items?${buildUrlWithFilters(args)}`,
        method: 'GET',
      }),
    }),

    downloadInventoryReportCSV: builder.mutation<Response<{ data: string; filename: string; }>, {
      limit?: number;
      page?: number;
      where?: string;
      sort?: string;
    }>({
      query: (args) => ({
        url: `${APIS_ENDPOINTS.vendorInventory}/download-csv?${buildUrlWithFilters(args)}`,
        method: 'GET',
      }),
    }),

    fetchInventoryItems: builder.mutation<Response<InventoryItem[]>, {
      limit?: number;
      page?: number;
      where?: string;
      sort?: string;
    }>({
      query: (args) => ({
        url: `${APIS_ENDPOINTS.vendorInventory}/items?${buildUrlWithFilters(args)}`,
        method: 'GET',
      }),
    }),

    updateInventoryItem: builder.mutation<InventoryItem, { id: string; body: Partial<InventoryItem> }>({
      query: ({ id, body }) => ({
        url: `${APIS_ENDPOINTS.vendorInventory}/items/${id}`,
        method: 'PATCH',
        body,
      }),
    }),

    deleteInventoryItem: builder.mutation<void, string>({
      query: (id) => ({
        url: `${APIS_ENDPOINTS.vendorInventory}/items/${id}`,
        method: 'DELETE',
      }),
    }),

    getAvailableTimeSlots: builder.query<any, { productId: string; startDate: Date; endDate: Date }>({
      query: ({ productId, startDate, endDate }) => ({
        url: `${APIS_ENDPOINTS.vendorInventory}/${productId}/available-slots`,
        method: 'GET',
        body: { startDate, endDate },
      }),
    }),

    updateInventoryItemStatus: builder.mutation<InventoryItem, { id: string; status: VendorInventoryItemStatus }>({
      query: ({ id, status }) => ({
        url: `${APIS_ENDPOINTS.vendorInventory}/items/${id}/status`,
        method: 'PATCH',
        params: { status },
      }),
    }),

    getInventoryIdentifiers: builder.query<string[], { productId: string; vendorId: string }>({
      query: ({ productId, vendorId }) => ({
        url: `${APIS_ENDPOINTS.vendorInventory}/identifiers`,
        method: 'GET',
        params: { productId, vendorId }
      }),
    }),
  }),
});

export const {
  useCreateInventoryItemMutation,
  useGetAllInventoryItemsQuery,
  useFetchInventoryItemsMutation,
  useDownloadInventoryReportCSVMutation,
  useUpdateInventoryItemMutation,
  useDeleteInventoryItemMutation,
  useGetAvailableTimeSlotsQuery,
  useUpdateInventoryItemStatusMutation,
  useGetInventoryIdentifiersQuery,
} = VendorInventoryAPI;
