import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import { Response, User } from '@/types';

interface InventoryItem {
  id: string;
  productId: string;
  identifier: string;
  availableFrom: Date;
  availableTo: Date;
  metadata?: Record<string, any>;
  status: VendorInventoryItemStatus;
  bookingCount: number;
  createdAt: Date;
  updatedAt: Date;
  assignedMentorId: string;
  assignedMentor: User;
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

    getAllInventoryItems: builder.query<Response<InventoryItem[]>, { productId: string; vendorId?: string }>({
      query: ({ productId, vendorId }) => ({
        url: `${APIS_ENDPOINTS.vendorInventory}/${productId}/items`,
        method: 'GET',
        params: vendorId ? { vendorId } : undefined,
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
  }),
});

export const {
  useCreateInventoryItemMutation,
  useGetAllInventoryItemsQuery,
  useUpdateInventoryItemMutation,
  useDeleteInventoryItemMutation,
  useGetAvailableTimeSlotsQuery,
  useUpdateInventoryItemStatusMutation,
} = VendorInventoryAPI;
