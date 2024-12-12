import { createApi } from '@reduxjs/toolkit/query/react';
import { AddMentorFormData, MentorResp } from './../../features/Mentors/types/index';
import { APIS_ENDPOINTS } from 'constants/endpoints';
import { baseQuery } from '.';
import { buildUrlWithFilters } from 'lib/helper/functional';
import { BaseFilter } from 'types/asset';
import { Response } from '@/types';
import { TableSortValueType } from 'types/table';

export const mentorApi = createApi({
  reducerPath: 'mentorApi',
  baseQuery: baseQuery,
  tagTypes: ['Mentor'],
  endpoints: (builder) => ({
    // Get all mentors
    getMentors: builder.mutation<
    Response<MentorResp[]>, {
        search?: string;
        page?: number;
        limit?: number;
        where?: BaseFilter;
        sort?: TableSortValueType;
    }>({
      query: ({ search, page, limit, where, sort }) => ({
        url: `${APIS_ENDPOINTS.MENTOR.GET_ALL}?${buildUrlWithFilters({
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

    // Get single mentor
    // getMentor: builder.query<IMentorResponse, string>({
    //   query: (id) => ({
    //     url: APIS_ENDPOINTS.MENTOR.GET_BY_ID.replace(':id', id),
    //     method: 'GET',
    //   }),
    //   providesTags: ['Mentor'],
    // }),

    // Create mentor
    createMentor: builder.mutation<MentorResp, AddMentorFormData>({
      query: (mentor) => ({
        url: APIS_ENDPOINTS.MENTOR.CREATE,
        method: 'POST',
        body: mentor,
      }),
      invalidatesTags: ['Mentor'],
    }),

    // Update mentor
    updateMentor: builder.mutation<MentorResp, { id: string; mentor: Omit<AddMentorFormData, 'email'> }>({
      query: ({ id, mentor }) => ({
        url: APIS_ENDPOINTS.MENTOR.UPDATE.replace(':id', id),
        method: 'PUT',
        body: mentor,
      }),
      invalidatesTags: ['Mentor'],
    }),

    // Delete mentor
    deleteMentor: builder.mutation<void, string>({
      query: (id) => ({
        url: APIS_ENDPOINTS.MENTOR.DELETE.replace(':id', id),
        method: 'DELETE',
      }),
      invalidatesTags: ['Mentor'],
    }),

    // Assign mentor
    assignMentor: builder.mutation<void, { bookingId: string; mentorId: string }>({
      query: ({ bookingId, mentorId }) => ({
        url: APIS_ENDPOINTS.assignBookingToMentor.replace(':bookingId', bookingId).replace(':mentorId', mentorId),
        method: 'POST',
      }),
      invalidatesTags: ['Mentor'],
    }),

    // Get mentor details
    getMentorDetails: builder.query<MentorResp, string>({
      query: (id) => ({
        url: APIS_ENDPOINTS.MENTOR.GET_BY_ID.replace(':id', id),
        method: 'GET',
      }),
    }),
  }),
});

export const {
  useGetMentorsMutation,
//   useGetMentorQuery,
  useCreateMentorMutation,
  useUpdateMentorMutation,
  useDeleteMentorMutation,
  useAssignMentorMutation,
  useGetMentorDetailsQuery,
} = mentorApi;
