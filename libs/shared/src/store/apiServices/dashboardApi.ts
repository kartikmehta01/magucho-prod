import { DashboardItem } from '@/components/DashBoard/types';
import { Response } from '@/types';
import { baseQuery } from './';
import { createApi } from '@reduxjs/toolkit/query/react';
import { transformResponse } from 'lib/helper/api.helper';
interface IDashboard {
  dashboard: DashboardItem[];
}

export const dashboardAPI = createApi({
  reducerPath: 'Dashboard',
  refetchOnFocus: true,
  baseQuery,
  endpoints: (builder) => ({
    getDashboardData: builder.query<Response<IDashboard>, { url: string }>({
      query: ({ url }) => ({
        url: url,
        transformResponse: transformResponse,
      }),
    }),
  }),
});

export const { useGetDashboardDataQuery } = dashboardAPI;
