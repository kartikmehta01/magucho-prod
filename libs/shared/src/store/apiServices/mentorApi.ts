import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { IMentor, IMentorResponse } from '@/types';
import { APIS_ENDPOINTS } from 'constants/endpoints';

export const mentorApi = createApi({
  reducerPath: 'mentorApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: process.env.NEXT_PUBLIC_API_URL,
    credentials: 'include',
  }),
  tagTypes: ['Mentor'],
  endpoints: (builder) => ({
    // Get all mentors
    getMentors: builder.query<IMentorResponse[], void>({
      query: () => ({
        url: APIS_ENDPOINTS.MENTOR.GET_ALL,
        method: 'GET',
      }),
      providesTags: ['Mentor'],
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
    createMentor: builder.mutation<IMentorResponse, IMentor>({
      query: (mentor) => ({
        url: APIS_ENDPOINTS.MENTOR.CREATE,
        method: 'POST',
        body: mentor,
      }),
      invalidatesTags: ['Mentor'],
    }),

    // Update mentor
    updateMentor: builder.mutation<IMentorResponse, { id: string; mentor: Partial<IMentor> }>({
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
  }),
});

export const {
  useGetMentorsQuery,
//   useGetMentorQuery,
  useCreateMentorMutation,
  useUpdateMentorMutation,
  useDeleteMentorMutation,
} = mentorApi;
