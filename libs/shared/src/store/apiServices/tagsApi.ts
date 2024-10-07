import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import { OptionsProps } from '@/elements/Select';
import { createGetRequest, transformResponse } from 'lib/helper/api.helper';
import { TAG_QUERY_REFETCH_DATA } from 'constants/queryKey';

interface TagBody {
  url: string;
  search?: string;
  assetType?: string;
  select?: string[];
}
export const tagsApi = createApi({
  reducerPath: 'tagsApi',
  baseQuery,
  tagTypes: [TAG_QUERY_REFETCH_DATA],
  endpoints: (builder) => ({
    getOptionsData: builder.query<OptionsProps[], TagBody>({
      query: (body) =>
        createGetRequest({
          endpoint: `${body.url}`,
        })(body, { isAppendingAllBodyProps: true, deleteKey: 'url' }),
      transformResponse: transformResponse,
      providesTags: [TAG_QUERY_REFETCH_DATA],
    }),
    getLabelsValues: builder.query<OptionsProps[], TagBody>({
      query: (body) =>
        createGetRequest({
          endpoint: `${body.url}`,
        })(body, { isAppendingAllBodyProps: true, deleteKey: 'url' }),
      transformResponse: transformResponse,
    }),
  }),
});
export const { useGetOptionsDataQuery, useGetLabelsValuesQuery } = tagsApi;
