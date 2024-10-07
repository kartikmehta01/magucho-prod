'use client';

import {
  RatingManagementAction,
  RatingRequest,
  ReviewsResponse,
} from '../../types';
import {
  pathToDeleteReviewApiMap,
  pathToReviewApiMap,
} from '../../constant/static';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import {
  useDeleteReviewMutation,
  useGetReviewsMutation,
} from '@/service/ratingApi';
import { useCallback, useEffect, useState } from 'react';

import { CATEGORY_ACTION_CONTENT } from 'constants/static';
import ConfirmationModal from '@/components/ConfirmationModal';
import PaginationList from '@/features/pagination/components/PaginationList';
import { ROLES } from '@/features/authentication/types';
import RatingModal from '../ratingModal';
import { RatingTableHeaders } from './Column';
import { RatingTableHeadersVendor } from './ColumnVendor';
import React from 'react';
import { Table } from '@/components/Table';
import { setPageLoader } from '@/segments/loading.Slice';
import { showToast } from '@/toast';
import { useMemo } from 'react';
import usePagination from '@/features/pagination/hooks/usePagination';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function RatingTable({
  typeOfAsset,
  role,
  assetId,
}: {
  typeOfAsset: string;
  assetId: string;
  role: ROLES;
}) {
  const [listOfElements, setListOfElements] = useState<ReviewsResponse[]>([]);
  const [reviewUrl, setReviewUrl] = useState('');

  const [request, setRequest] = React.useState<ReviewsResponse | null>(null);

  const [pendingAction, setPendingAction] =
    React.useState<RatingManagementAction>(RatingManagementAction.NONE);
  const [getReviews, responseOfReviews] = useGetReviewsMutation();
  const [cellClickedId, setSellClickId] = useState<string>();
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [showEdit, setShowEdit] = useState(false);
  const [isValid, setIsValid] = useState(true);
  const [deleteReview, responseOfDel] = useDeleteReviewMutation();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (responseOfDel.isError) {
      if ('data' in responseOfDel.error) {
        showToast(responseOfDel.error.data.message, 'error');
        return;
      }
    }
    if (responseOfDel.isSuccess) {
      if ('message' in responseOfDel.data && responseOfDel.data.message) {
        showToast(responseOfDel.data.message, 'success');
      }
      setSellClickId(request?.id);
      dispatch(setPageLoader(false));
    }
  }, [responseOfDel]);

  const filterArgs = useMemo(() => {
    return {
      url: reviewUrl,
      pageSize: 10,
      page: 1,
    };
  }, [reviewUrl, cellClickedId, assetId]);

  const { pageInfo, setPageInfo, setFuncArgs, jump, prev, next } =
    usePagination<RatingRequest>(getReviews, filterArgs, isValid);
  const refetchRatingTableData = useCallback(() => {
    getReviews(filterArgs);
  }, [filterArgs]);
  useEffect(() => {
    if (reviewUrl) {
      setIsValid(false);
      setFuncArgs(filterArgs);
    }
  }, [filterArgs]);

  useEffect(() => {
    if (responseOfReviews.isError) {
      if ('data' in responseOfReviews.error) {
        showToast(responseOfReviews.error.data.message, 'error');
        return;
      }
    }
    if (responseOfReviews.isSuccess) {
      if ('data' in responseOfReviews.data && responseOfReviews.data.data) {
        setPageInfo(responseOfReviews.data.pageInfo);
        setListOfElements(responseOfReviews.data.data);
        dispatch(setPageLoader(false));
      }
    }
  }, [responseOfReviews]);

  const handleAction = React.useCallback(
    (action: RatingManagementAction, request: ReviewsResponse): void => {
      setPendingAction(action);
      setRequest(request);
      handleDetails(action);
    },
    [],
  );

  const handleDetails = (action: string) => {
    switch (action) {
      case RatingManagementAction.NONE:
        break;
      case RatingManagementAction.VIEW:
        setShowEdit(true);
        setTitle(CATEGORY_ACTION_CONTENT.EDIT.title);
        setContent(CATEGORY_ACTION_CONTENT.EDIT.content);
        break;
      case RatingManagementAction.DELETE:
        setTitle(CATEGORY_ACTION_CONTENT.DELETE.title);
        setContent(CATEGORY_ACTION_CONTENT.DELETE.content);
        break;
      default:
        break;
    }
  };

  const closeModal = React.useCallback(
    (): void => setPendingAction(RatingManagementAction.NONE),
    [],
  );
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);

  const handlePendingAction = React.useCallback((): void => {
    let urlTemp;
    switch (pendingAction) {
      case RatingManagementAction.NONE:
        break;
      case RatingManagementAction.VIEW:
        break;
      case RatingManagementAction.DELETE:
        urlTemp = pathToDeleteReviewApiMap[typeOfAsset];
        urlTemp = urlTemp.replace('{id}', request?.id || '');
        deleteReview({ url: urlTemp });
        break;
      default:
        break;
    }
    setPendingAction(RatingManagementAction.NONE);
  }, [pendingAction, request]);

  useEffect(() => {
    const urlTemplateReview = pathToReviewApiMap[typeOfAsset];
    if (assetId && urlTemplateReview) {
      const url =
        urlTemplateReview && urlTemplateReview.replace('{id}', assetId || '');
      setReviewUrl(url);
    }
  }, [assetId]);

  if (pageLoader) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }
  return (
    <div className="custom-margin-asset">
      <Table
        columns={
          role === ROLES.admin ? RatingTableHeaders : RatingTableHeadersVendor
        }
        rows={listOfElements}
        onAction={handleAction}
      />

      {pageInfo &&
        pageInfo?.totalCount > 0 &&
        pageInfo.currentPage &&
        pageInfo.totalPage > 1 && (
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
        )}

      <ConfirmationModal
        title={title}
        content={content}
        open={pendingAction === RatingManagementAction.DELETE}
        onClose={closeModal}
        onYes={handlePendingAction}
      />
      {pendingAction === RatingManagementAction.VIEW && request && (
        <RatingModal
          refetch={refetchRatingTableData}
          typeOfAsset={typeOfAsset}
          reviewItem={request}
          show={showEdit}
          setShow={setShowEdit}
          role={role}
        />
      )}
    </div>
  );
}
