import { Button, Container, Form } from '@/React-Bootstrap';
import { Table } from '@/components/Table';
import { ROLES } from '@/features/authentication/types';
import { useState, useEffect, useMemo, useCallback } from 'react';
import InventoryModal from '../modals/InventoryModal';
import { ActionStateContext } from '@/components/Table/ActionContext';
import { InventoryTableContext } from './InventoryContext';
import { getFilteredHeaders } from 'lib/helper/functional';
import { InventoryTableHeaders } from './Column';
import { InventoryItem, InventoryManagementAction } from '../../types';
import ConfirmationModal from '@/components/ConfirmationModal';
import { showToast } from '@/toast';
import { useDeleteInventoryItemMutation, useFetchInventoryItemsMutation, useDownloadInventoryReportCSVMutation } from '@/service/vendorInventoryApi';
import { useRouter, useSearchParams } from 'next/navigation';
import { FilterPrefix, TableFilterStoreType, TableSortValueType, PaginationWithoutArgs, SortOrder } from '@/types';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import usePagination from '@/features/pagination/hooks/usePagination';
import PaginationList from '@/features/pagination/components/PaginationList';
import { useGetFilteredProductsMutation } from '@/service/productApi';
import { ProductListingItem } from '@/features/product/types';
import { InventoryViewType } from './ViewToggle';
import CalendarView from './CalendarView';
import './styles.scss';

interface InventoryProps {
  role: ROLES;
  view: InventoryViewType;
}

export default function Inventory({ role, view }: InventoryProps) {
  const [showModal, setShowModal] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [pendingAction, setPendingAction] = useState<InventoryManagementAction>(InventoryManagementAction.NONE);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>({});
  const [filterArgs, setFilterArgs] = useState({
    limit: 10,
    page: 1,
  });

  const [products, setProducts] = useState<ProductListingItem[]>([]);
  const [getFilteredProducts] = useGetFilteredProductsMutation();

  const queryArgs = useMemo(() => ({
    limit: 10,
    page: filterArgs.page,
    ...(Object.keys(filterValue).length > 0 && {
      where: JSON.stringify(filterValue),
    }),
    ...(Object.keys(sortTableFilter).length > 0 && {
      sort: JSON.stringify([sortTableFilter]),
    }),
  }), [filterArgs.page, filterValue, sortTableFilter]);

  const [fetchInventoryItems, { data: inventoryData, isLoading }] = useFetchInventoryItemsMutation();

  const [deleteInventoryItem] = useDeleteInventoryItemMutation();

  const [downloadInventoryReportCSV] = useDownloadInventoryReportCSVMutation();

  const { pageInfo, setPageInfo, jump, prev, next } = 
    usePagination<PaginationWithoutArgs>(fetchInventoryItems, queryArgs);

  useEffect(() => {
    setFilterArgs(prev => ({
      ...prev,
      page: 1,
      ...(Object.keys(filterValue).length > 0 && {
        where: JSON.stringify(filterValue),
      }),
      ...(Object.keys(sortTableFilter).length > 0 && {
        sort: JSON.stringify([sortTableFilter]),
      }),
    }));
  }, [filterValue, sortTableFilter]);

  useEffect(() => {
    fetchInventoryItems(queryArgs);
  }, [fetchInventoryItems, queryArgs]);

  useEffect(() => {
    if (inventoryData) {
      setPageInfo(inventoryData.pageInfo);
    }
  }, [inventoryData]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getFilteredProducts({
          page: 1,
          pageSize: 1000 // Fetch all products, adjust as needed
        }).unwrap();
        
        if (response?.data) {
          setProducts(response.data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        showToast('Error fetching products', 'error');
      }
    };

    fetchProducts();
  }, [getFilteredProducts]);

  const handleAction = (action: InventoryManagementAction, item: InventoryItem) => {
    setSelectedItem(item);
    setPendingAction(action);
    if (action === InventoryManagementAction.UPDATE) {
      setShowEdit(true);
    }
  };

  const handlePendingAction = async () => {
    try {
      if (pendingAction === InventoryManagementAction.DELETE && selectedItem) {
        await deleteInventoryItem(selectedItem.id).unwrap();
        await fetchInventoryItems(queryArgs);
        showToast('Item deleted successfully', 'success');
      }
    } catch (error) {
      showToast('Error occurred', 'error');
    } finally {
      closeModal();
    }
  };

  const closeModal = () => {
    setPendingAction(InventoryManagementAction.NONE);
    setSelectedItem(null);
    setShowEdit(false);
  };

  const onSortChange = (name: keyof InventoryItem, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };

  const onFilterChange = useCallback(
    (name: keyof InventoryItem, val: string) => {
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
    },
    [],
  );

  const renderView = () => {
    if (view === InventoryViewType.CALENDAR) {
      return (
        <CalendarView 
          inventoryData={inventoryData?.data}
          isLoading={isLoading}
          filterValue={filterValue}
          onFilterChange={onFilterChange}
        />
      );
    }

    return (
      <>
        <div style={{ overflowX: 'auto', width: '100%' }}>
          <div style={{ minWidth: '1350px'}}>
            <ActionStateContext.Provider value={new InventoryTableContext()}>
              {isLoading ? (
                <div style={{ textAlign: 'center', marginTop: '20px' }}>Loading inventory...</div>
              ) : (
                <Table
                  columns={getFilteredHeaders({
                    headers: InventoryTableHeaders,
                    filterKey: role === ROLES.admin ? ['id'] : [],
                  })}
                  rows={inventoryData?.data || []}
                  onAction={handleAction}
                  onFilterChange={onFilterChange}
                  onSortChange={onSortChange}
                  sortFilter={sortTableFilter}
                  appliedfilters={ConvertToFiltersType(filterValue)}
                  isLoading={isLoading}
                />
              )}
            </ActionStateContext.Provider>
          </div>
        </div>
        <ConfirmationModal
          title="Delete Inventory"
          content="Are you sure you want to delete this inventory item?"
          open={pendingAction === InventoryManagementAction.DELETE}
          onClose={closeModal}
          onYes={handlePendingAction}
        />

        {(showModal || showEdit) && (
          <InventoryModal
            show={showModal || showEdit}
            onClose={() => {
              closeModal();
              setShowModal(false);
              fetchInventoryItems(queryArgs);
            }}
            inventoryItem={selectedItem}
            products={products}
          />
        )}

        {pageInfo?.totalCount &&
          pageInfo.currentPage &&
          pageInfo.totalPage > 1 ? (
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
        ) : null}
      </>
    );
  };

  return (
    <Container fluid className="product-table form-card">
      <div className="header-with-btn mb-4 d-flex justify-content-between">
        <div>
          {role === ROLES.vendor && (
            <Button
              variant="primary"
              className="me-2"
              onClick={() => setShowModal(true)}
            >
              Add
            </Button>
          )}
        </div>
        <Button
          className="modal-btn"
          variant="primary"
          onClick={async () => {
            const data = await downloadInventoryReportCSV(queryArgs);
            if ('data' in data && data.data?.data) {
              const responseData = data.data.data;
              // Download bookings CSV
              if (responseData?.data) {
                const inventoryBlob = new Blob([responseData.data], { type: 'text/csv' });
                const inventoryUrl = window.URL.createObjectURL(inventoryBlob);
                const inventoryLink = document.createElement('a');
                inventoryLink.href = inventoryUrl;
                inventoryLink.setAttribute('download', responseData.filename || 'inventory.csv');
                document.body.appendChild(inventoryLink);
                inventoryLink.click();
                inventoryLink.remove();
                window.URL.revokeObjectURL(inventoryUrl);
              }
            }
          }}
        >
          Download
        </Button>
      </div>
      {renderView()}
    </Container>
  );
}
