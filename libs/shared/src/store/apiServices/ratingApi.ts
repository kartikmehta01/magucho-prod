import { Response } from '@/types';
import {
  RatingRequest,
  RatingResponse,
  ReviewsResponse,
  AttributesItem,
  ReviewType,
} from '@/features/rating/types';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import { buildUrlWithFilters } from 'lib/helper/functional';

export const ratingAPI = createApi({
  reducerPath: 'Rating',
  baseQuery,
  endpoints: (builder) => ({
    getRatings: builder.mutation<Response<RatingResponse[]>, RatingRequest>({
      query: (body: RatingRequest) => ({
        url: body.url ?? '',
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getRatingsAttributes: builder.mutation<
      Response<AttributesItem[]>,
      RatingRequest
    >({
      query: ({ url, page, pageSize }) => ({
        url: url ?? '',
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getReviews: builder.mutation<Response<ReviewsResponse[]>, RatingRequest>({
      query: ({ url, page, pageSize }) => ({
        url: `${url}?${buildUrlWithFilters({
          page,
          pageSize,
        })}`,
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getMyReviews: builder.mutation<Response<ReviewsResponse>, RatingRequest>({
      query: ({ url }) => ({
        url: url ?? '',
        method: 'GET',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    addReview: builder.mutation({
      query: ({
        url,
        page,
        pageSize,
        body,
      }: {
        body: ReviewType;
        url: string;
        pageSize?: number;
        page?: number;
      }) => ({
        url: `${url}`,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    createAttribute: builder.mutation({
      query: ({
        url,
        body,
      }: {
        body: {
          label: string;
        };
        url: string;
      }) => ({
        url: `${url}`,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    createComment: builder.mutation({
      query: ({
        url,
        body,
      }: {
        body: {
          comment: string;
        };
        url: string;
      }) => ({
        url: `${url}`,
        method: 'POST',
        body,
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteAttribute: builder.mutation({
      query: ({ url }: { url: string }) => ({
        url: `${url}`,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deleteReview: builder.mutation({
      query: ({ url }: { url: string }) => ({
        url: `${url}`,
        method: 'DELETE',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});

export const {
  useGetRatingsMutation,
  useGetReviewsMutation,
  useGetRatingsAttributesMutation,
  useGetMyReviewsMutation,
  useAddReviewMutation,
  useCreateAttributeMutation,
  useDeleteAttributeMutation,
  useDeleteReviewMutation,
  useCreateCommentMutation,
} = ratingAPI;
