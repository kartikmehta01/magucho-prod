import { useAppDispatch, useAppSelector } from '@/hooks';
import { useCallback, useEffect, useRef, useState } from 'react';

import { PaginationInfo } from '../types';
import { setPageLoader } from '@/segments/loading.Slice';

export default function usePagination<ArgsType>(
  getData: (args: ArgsType) => void,
  initialArgs: ArgsType,
  isValid?: boolean,
  stopLoaderCheck?: boolean,
) {
  stopLoaderCheck = stopLoaderCheck === undefined ? true : false;
  const dispatch = useAppDispatch();
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const isLoading = useRef<boolean>();
  const [pageInfo, setPageInfo] = useState<PaginationInfo>();
  const [funcArgs, setFuncArgs] = useState<ArgsType>(initialArgs);

  useEffect(() => {
    if (stopLoaderCheck) {
      isLoading.current = false;
    } else {
      isLoading.current = pageLoader;
    }
  }, [pageLoader, stopLoaderCheck]);

  const updatePage = useCallback(
    (newPage: number) => {
      if (pageInfo) {
        setPageInfo((prevState) => ({
          ...(prevState as PaginationInfo),
          currentPage: newPage,
        }));
        setFuncArgs({ ...funcArgs, page: newPage });
      }
    },
    [pageInfo, funcArgs],
  );

  const next = useCallback(
    (page?: number) => {
      if (isLoading.current) return;
      if (page) {
        updatePage(page + 1);
        return;
      }

      if (pageInfo && pageInfo.currentPage < pageInfo.totalPage) {
        updatePage(pageInfo.currentPage + 1);
      }
    },
    [pageInfo, updatePage, isLoading],
  );

  const prev = useCallback(
    (page?: number) => {
      if (page) {
        updatePage(page - 1);
        return;
      }

      if (pageInfo && pageInfo.currentPage > 1) {
        updatePage(pageInfo.currentPage - 1);
      }
    },
    [pageInfo, updatePage],
  );

  const jump = useCallback(
    (page: number) => {
      if (pageInfo) {
        updatePage(page);
      }
    },
    [pageInfo, updatePage],
  );

  useEffect(() => {
    if (isValid) {
      return;
    }
    dispatch(setPageLoader(true));
    getData(funcArgs);
  }, [funcArgs, getData, isValid]);

  const refecthData = useCallback(() => {
    if (isValid) {
      return;
    }
    getData(funcArgs);
  }, [funcArgs, getData, isValid]);

  return {
    pageInfo,
    setPageInfo,
    setFuncArgs,
    refecthData,
    next,
    prev,
    jump,
  };
}
