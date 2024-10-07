'use client';

import { Button, Modal } from '@/React-Bootstrap';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';

import { ARROWBACK } from '@/assets/images';
import { AssetSearchResult } from '../types';
import CustomImage from 'elements/ImageWithPlaceholder';
import EmptyList from '@/components/EmptyList';
import InfiniteScroller from '@/features/pagination/components/InfiniteScroller';
import Item from './Item';
import LoadingSpinner from '@/components/LoadingSpinner';
import SearchInput from './SearchInput';
import { setPageLoader } from '@/segments/loading.Slice';
import { useAppDispatch } from 'hooks/storeHook';
import usePagination from '@/features/pagination/hooks/usePagination';
import { useSearchAssetMutation } from '@/service/assetSearchApi';

const Search = () => {
  const [modal, setModal] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>('');
  const [debouncedInputValue, setDebouncedInputValue] = useState<string>('');
  const [searchResult, setSearchResult] = useState<AssetSearchResult[]>([]);

  const [SearchAsset, response] = useSearchAssetMutation();
  const dispatch = useAppDispatch();
  const onChange = useCallback((val: string) => {
    setSearchText(val);
  }, []);

  const onHide = useCallback(() => {
    setSearchText('');
    setModal(false);
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedInputValue(searchText);
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [searchText, 500]);

  const filterArgs = useMemo(() => {
    return {
      search: debouncedInputValue.trim(),
      limit: 10,
      page: 1,
    };
  }, [debouncedInputValue]);

  const { setPageInfo, setFuncArgs, next } = usePagination<{
    search: string;
    limit: number;
    page: number;
  }>(SearchAsset, filterArgs, debouncedInputValue ? false : true);

  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [debouncedInputValue]);

  useEffect(() => {
    if (!debouncedInputValue) {
      setSearchResult([]);
    }
  }, [debouncedInputValue]);

  useEffect(() => {
    if (response?.isLoading) {
      dispatch(setPageLoader(false));
    }
    if (response.isSuccess && response.data.data) {
      setModal(true);
      setPageInfo(response.data.pageInfo);
      dispatch(setPageLoader(false));
      let searchResultlet;
      if (response.data.pageInfo && response.data.pageInfo.currentPage > 1) {
        searchResultlet = [...searchResult, ...response.data.data];
      } else {
        searchResultlet = response.data.data;
      }
      setSearchResult(searchResultlet);
    }
    if (response.isError) {
      dispatch(setPageLoader(false));
    }
  }, [response]);

  const onClick = useCallback(() => {
    setModal(false);
    setSearchResult([]);
    setDebouncedInputValue('');
    setSearchText('');
  }, []);

  return (
    <>
      <SearchInput
        defaultValue={searchText}
        onChange={onChange}
        onClick={() => setModal(true)}
        isPopupSearch={modal}
      />
      <Modal show={modal} onHide={onHide} className="search-modal">
        <div className="detail-mobile-header">
          <div className="icon-container">
            <Button
              className="back-btn"
              onClick={(e) => {
                setModal(false);
              }}
            >
              <CustomImage src={ARROWBACK} alt="back" width={20} height={20} />
            </Button>
          </div>
          <h3 className="heading">Search</h3>
          <div className="icon-container" />
        </div>
        <Modal.Header>
          <SearchInput
            onClick={() => setModal(true)}
            defaultValue={searchText}
            onChange={onChange}
            isPopupSearch={modal}
          />
        </Modal.Header>
        <Modal.Body>
          {response.isLoading && searchResult.length === 0 ? (
            <LoadingSpinner extraClass="listing-spinner" />
          ) : (
            <InfiniteScroller next={next} height="480px">
              {searchResult?.length !== 0 ? (
                <>
                  <ul className="search-list">
                    {searchResult.map((item) => (
                      <Item item={item} key={item.name} onClick={onClick} />
                    ))}
                  </ul>
                </>
              ) : (
                <EmptyList
                  className="p-2"
                  subTitle={false}
                  listName="search result"
                />
              )}
            </InfiniteScroller>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
};

export default memo(Search);
