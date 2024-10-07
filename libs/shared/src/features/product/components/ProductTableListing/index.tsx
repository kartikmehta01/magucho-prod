import { APIS_ENDPOINTS, VENDOR_ENDPOINTS } from 'constants/endpoints';
import {
  AdminAssetActions,
  ProductListingItem,
  ProductManagementAction,
} from '../../types';
import {
  AssetFilter,
  AssetFilterAction,
  FilterPrefix,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import {
  MODAL_LINK_CONTENT,
  PRODUCT_ACTIONS,
  publishedCheckListForAdmin,
  publishedCheckListForVendor,
} from 'constants/static';
import { PageInfo, Response } from '@/types';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  checkPendingActionProduct,
  handleActions,
  handleModalContent,
} from './functional';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import {
  useDeleteProductMutation,
  useUpdateAssetStatusMutation,
} from '@/service/vendorApiServices/assetActionsManagement';

import { ActionStateContext } from '@/components/Table/ActionContext';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import EmptyList from '@/components/EmptyList';
import Link from 'next/link';
import LoadingSpinner from '@/components/LoadingSpinner';
import PaginationList from '@/features/pagination/components/PaginationList';
import { ProductListActionsContext } from './ProductListActionContext';
import { ProductListActionsContextAdmin } from './ProductListActionContextAdmin';
import { ProductTableHeaders } from './Column';
import { ProductTableHeadersAdmin } from './ColumnForAdmin';
import { ROLES } from '@/features/authentication/types';
import { Table } from '@/components/Table';
import { setPageLoader } from '@/segments/loading.Slice';
import { showToast } from '@/toast';
import { useFilter } from 'context/FilterHook';
import { useGetFilteredProductsMutation } from '@/service/productApi';
import usePagination from '@/features/pagination/hooks/usePagination';

const ProductTableListing = ({
  role,
  createLink,
}: {
  role: ROLES;
  createLink?: string;
}) => {
  //   const [sortBy, setSortBy] = useState<(typeof dummyrows)[0]>();
  const { categories, sortFilter, tags, vendor, availableLocation } =
    useFilter();

  //For holding Product List
  const [productData, setProductData] = useState<ProductListingItem[]>([]);
  const [product, setProduct] = useState<ProductListingItem | null>();
  const [responsePageIfo, setResponsePageIfo] = useState<PageInfo>();
  const dispatch = useAppDispatch(); // Using for loader
  const [pendingAction, setPendingAction] = React.useState<
    ProductManagementAction | AdminAssetActions
  >(ProductManagementAction.NONE);
  const [getFilteredProducts, response] = useGetFilteredProductsMutation(); //Mutation that we can pass to pagination hook
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');

  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});

  const onSortChange = (name: keyof ProductListingItem, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };

  const onFilterChange = (name: keyof ProductListingItem, val: string) => {
    setFilterValue((prevData) => {
      const updatedData = { ...prevData };
      if (
        (val === FilterPrefix || val === '') &&
        updatedData.hasOwnProperty(name)
      ) {
        delete updatedData[name];
      } else if (val === 'true' || val === 'false') {
        updatedData[name] = val === 'true' ? true : false;
      } else {
        updatedData[name] = val;
      }

      return updatedData;
    });
  };

  // Memorizing the arguments
  const filterArgs = useMemo(() => {
    const defaultFilters = {
      categories,
      sort: sortFilter,
      tags,
      vendors: vendor,
      locations: availableLocation,
      pageSize: 10,
      page: 1,
    };

    // const filters =
    //   status === AssetFilterAction.NONE
    //     ? defaultFilters
    //     : { ...defaultFilters, status: status };

    return defaultFilters;
  }, [
    categories,
    sortFilter,
    tags,
    vendor,
    availableLocation,
    // status,
  ]);

  //using pagination Hook
  const { setPageInfo, setFuncArgs, next, jump, prev } =
    usePagination<AssetFilter>(getFilteredProducts, filterArgs); // Pagination Hook returns

  //set arguments when filter changes
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [categories, sortFilter, tags, vendor, availableLocation, status]);

  //Page Loader
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const [updateProductStatus, responseForUpdate] =
    useUpdateAssetStatusMutation();
  const [deleteProduct, responseForDelete] = useDeleteProductMutation();

  // When response changes
  useEffect(() => {
    if (response.isLoading) {
      dispatch(setPageLoader(true));
    } else if (response.isSuccess && response.data.data) {
      setPageInfo(response.data.pageInfo);
      setResponsePageIfo(response.data?.pageInfo);
      setProductData(response.data.data);
      dispatch(setPageLoader(false));
    }
  }, [response]);

  const handleAction = useCallback(
    (action: ProductManagementAction, Product: ProductListingItem): void => {
      setPendingAction(action);
      setProduct(Product);
      handleDetails(action);
    },
    [],
  );
  const closeModal = useCallback(
    (): void => setPendingAction(ProductManagementAction.NONE),
    [],
  );

  const handleDetails = useCallback((action: string) => {
    handleModalContent({
      action: action as ProductManagementAction,
      setTitle,
      setContent,
    });
  }, []);

  function handleResponse<T>(response: Response<T>) {
    if (response && response.data) {
      if (response.message && response.statusCode !== 200) {
        showToast(response.message, 'error');
      } else if (response.message && response.statusCode === 200) {
        showToast(response.message, 'success');
        getFilteredProducts(filterArgs);
      }
    }
  }

  useEffect(() => {
    if (responseForUpdate && responseForUpdate.data) {
      handleResponse<ProductListingItem>(responseForUpdate.data);
    } else if (responseForDelete && responseForDelete.data) {
      handleResponse<ProductListingItem>(responseForDelete.data);
    }
  }, [responseForUpdate, responseForDelete]);

  const handlePendingAction = useCallback((): void => {
    if (product)
      handleActions(
        pendingAction,
        product,
        updateProductStatus,
        deleteProduct,
        setPendingAction,
      );
  }, [pendingAction, productData]);

  if (pageLoader) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  return (
    <div className="position-relative">
      {createLink && (
        <div className="header-with-btn">
          <Link href={createLink} className="absolute-btn me-2 btn btn-primary">
            <span className="icon">+</span>
            Create
          </Link>
        </div>
      )}
      <ActionStateContext.Provider
        value={
          role === ROLES.vendor
            ? new ProductListActionsContext()
            : new ProductListActionsContextAdmin()
        }
      >
        <Table
          columns={
            role === ROLES.vendor
              ? ProductTableHeaders
              : ProductTableHeadersAdmin
          }
          rows={productData}
          onAction={handleAction}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
          sortFilter={sortTableFilter}
          appliedfilters={ConvertToFiltersType(filterValue)}
        />

        {responsePageIfo?.totalCount &&
        responsePageIfo.currentPage &&
        responsePageIfo.totalPage > 1 ? (
          <PaginationList
            totalCount={responsePageIfo?.totalCount}
            limit={responsePageIfo?.limit}
            siblingCount={1}
            currentPage={responsePageIfo?.currentPage}
            totalPage={responsePageIfo.totalPage}
            onNext={next}
            onPageChange={jump}
            onPrev={prev}
          />
        ) : (
          <></>
        )}
        <ConfirmationModal
          title={title}
          content={content}
          listOfLinks={
            pendingAction === AdminAssetActions.APPROVED && product?.slug
              ? [
                  {
                    label: MODAL_LINK_CONTENT.CHECK_PLATFORM_COMMISSION.title,
                    value:
                      VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.price_options.replace(
                        ':slug',
                        product.slug,
                      ),
                  },
                ]
              : []
          }
          open={checkPendingActionProduct<
            ProductManagementAction | AdminAssetActions
          >(pendingAction)}
          checkList={
            pendingAction === ProductManagementAction.PUBLISHED
              ? publishedCheckListForVendor
              : pendingAction === AdminAssetActions.APPROVED
              ? publishedCheckListForAdmin
              : []
          }
          onClose={closeModal}
          onYes={handlePendingAction}
        />
      </ActionStateContext.Provider>
    </div>
  );
};

export default ProductTableListing;
