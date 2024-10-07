'use client';

import { AssestTypes, AssetFilter, AssetListingItem } from '../../types';
import { Col, Container, Row } from '@/React-Bootstrap';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useEffect, useMemo, useState } from 'react';

import AssetCard from '../../components/AssetCard';
import AssetTypeFilter from '@/components/Filters/AssetTypeFilter';
import EmptyList from '@/components/EmptyList';
import InfiniteScroller from '../pagination/components/InfiniteScroller';
import LoadingSpinner from '@/components/LoadingSpinner';
import { WishlistItem } from './types';
import { setPageLoader } from '@/segments/loading.Slice';
import { useGetFilteredWishlistItemsMutation } from '@/service/wishlistApi';
import usePagination from '../pagination/hooks/usePagination';
import withAuth from 'hooks/withAuth';

const Wishlist = () => {
  const [getFilteredWishlist, response] = useGetFilteredWishlistItemsMutation();
  const [wishlistData, setWishlistData] = useState<WishlistItem[]>();
  const [refetch, setRefetch] = useState<string>('');
  const dispatch = useAppDispatch();
  const [filter, setFilter] = useState<AssestTypes | string>();

  const filterArgs = useMemo(() => {
    return {
      pageSize: 8,
      page: 1,
      assetType: filter,
    };
  }, [filter]);

  const { setPageInfo, setFuncArgs, next } = usePagination<AssetFilter>(
    getFilteredWishlist,
    filterArgs,
  );

  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filter]);

  useEffect(() => {
    if (refetch) {
      getFilteredWishlist(filterArgs);
    }
  }, [refetch]);

  const { pageLoader } = useAppSelector((state) => state.loadingSlice);

  useEffect(() => {
    if (response.isLoading) {
      dispatch(setPageLoader(true));
    } else if (response.isSuccess && response.data.data) {
      setPageInfo(response.data.pageInfo);
      const dataoutput = response?.data?.data.map((item) => {
        return {
          ...item,
          isWishlisted: true,
        };
      });
      let newproductData;
      if (
        response.data.pageInfo &&
        response.data.pageInfo.currentPage > 1 &&
        wishlistData
      ) {
        newproductData = [...wishlistData, ...dataoutput];
      } else {
        newproductData = dataoutput;
      }
      setWishlistData(newproductData);
      dispatch(setPageLoader(false));
    }
  }, [response]);

  return (
    <div className="main-container">
      <div className="wishlist-container">
        <Container>
          <div className="top-content">
            <h3 className="page-title">Wishlist</h3>
            <div className="container-title wish-filter">
              <AssetTypeFilter setFilter={setFilter} />
            </div>
          </div>
          <Row>
            {wishlistData && wishlistData?.length > 0 ? (
              <InfiniteScroller next={next} height="500px">
                {wishlistData?.map((item: WishlistItem, index: number) => (
                  <Col key={item.slug + index} xs={12} md={6} lg={3}>
                    <AssetCard
                      Refetch={setRefetch}
                      refetchContent={refetch}
                      key={item.slug}
                      assetItem={item as AssetListingItem}
                    />
                  </Col>
                ))}
                {pageLoader && <LoadingSpinner extraClass="listing-spinner" />}
              </InfiniteScroller>
            ) : pageLoader ? (
              <LoadingSpinner extraClass="listing-spinner" />
            ) : (
              <EmptyList
                messageHead="Nothing here yet"
                message={
                  'Select the bookmark icon to save the trainings and experiences you liked'
                }
                listName={'wishlist'}
              />
            )}
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default withAuth(Wishlist);
