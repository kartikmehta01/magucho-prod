import { APIS_ENDPOINTS } from '@/constants';
import { AssetFilter } from 'types/asset';
import { Response } from 'types/response';
import { UserListingItem } from '@/features/admin/types';
import { baseQuery } from '..';
import { buildUrlWithFilters } from 'lib/helper/functional';
import { createApi } from '@reduxjs/toolkit/query/react';

export const UsersManagementApi = createApi({
  reducerPath: 'UsersManagementApi',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    getUsers: builder.mutation<Response<UserListingItem[]>, any>({
      query: ({ page, limit, where, sort }) => ({
        url: `${
          APIS_ENDPOINTS.adminApiEndpoints.USERS.HOME
        }?${buildUrlWithFilters({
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
    updateUsersStatus: builder.mutation({
      query: ({ id, status }: { id?: string; status?: boolean }) => ({
        url: `${APIS_ENDPOINTS.adminApiEndpoints.USERS.UPDATE_STATUS.replace(
          ':id',
          id ?? '',
        )}`,
        method: 'PATCH',
        body: { isActive: status },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const { useUpdateUsersStatusMutation, useGetUsersMutation } =
  UsersManagementApi;
