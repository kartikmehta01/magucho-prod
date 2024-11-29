import { Button, Container, Form, Dropdown } from '@/React-Bootstrap';
import { Table } from '@/components/Table';
import { ROLES } from '@/features/authentication/types';
import { useState, useEffect, useMemo } from 'react';
import InventoryModal from '../modals/InventoryModal';
import { ActionStateContext } from '@/components/Table/ActionContext';
import { InventoryTableContext } from './InventoryContext';
import { getFilteredHeaders } from 'lib/helper/functional';
import { InventoryTableHeaders } from './Column';
import { InventoryItem, InventoryManagementAction } from '../../types';
import ConfirmationModal from '@/components/ConfirmationModal';
import { showToast } from '@/toast';
import { useDeleteInventoryItemMutation, useGetAllInventoryItemsQuery } from '@/service/vendorInventoryApi';
import { useGetVendorsMutation, VendorResp } from '@/service/vendorApi';
import React from 'react';

interface InventoryProps {
  role: ROLES;
  assetId: string;
  assetName: string;
}

export default function Inventory({ role, assetId, assetName }: InventoryProps) {
  const [showModal, setShowModal] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [pendingAction, setPendingAction] = useState<InventoryManagementAction>(InventoryManagementAction.NONE);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [selectedVendor, setSelectedVendor] = useState<string>('');
  const [vendors, setVendors] = useState<VendorResp[]>([]);
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [vendorSearch, setVendorSearch] = useState('');

  const { data: rawInventoryItems, isLoading, refetch } = useGetAllInventoryItemsQuery(
    {
      productId: assetId,
      vendorId: selectedVendor || undefined,
    },
    {
      skip: !selectedVendor,
    }
  );

  const [deleteInventoryItem] = useDeleteInventoryItemMutation();

  const [getVendors] = useGetVendorsMutation();

  useEffect(() => {
    if (selectedVendor) {
      refetch();
    }
  }, [selectedVendor, refetch]);

  useEffect(() => {
    getVendors({
      limit: 500,
    }).unwrap().then((res) => {
      setVendors(res.data || []);
    });
  }, []);

  useEffect(() => {
    if (rawInventoryItems?.data) {
      setInventoryItems(rawInventoryItems?.data || []);
    } else {
      setInventoryItems([]);
    }
  }, [rawInventoryItems]);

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

  const filteredVendors = useMemo(() => {
    return vendors.filter((vendor) => {
      const searchTerm = vendorSearch.toLowerCase();
      const fullName = `${vendor.fullName}`.toLowerCase();
      const email = vendor.email.toLowerCase();
      return fullName.includes(searchTerm) || email.includes(searchTerm);
    });
  }, [vendors, vendorSearch]);

  const CustomToggle = React.forwardRef<HTMLDivElement, any>(({ onClick }, ref) => {
    const selectedVendorDetails = vendors.find(v => v.id === selectedVendor);
    return (
      <Form.Select
        ref={ref as any}
        onClick={(e) => {
          e.preventDefault();
          onClick(e);
        }}
        value={selectedVendor}
        className="w-100"
      >
        <option>
          {selectedVendorDetails 
            ? `${selectedVendorDetails.fullName}`
            : 'Select Vendor'}
        </option>
      </Form.Select>
    );
  });

  const CustomMenu = React.forwardRef<HTMLDivElement, any>(
    ({ style, className }, ref) => {
      return (
        <div
          ref={ref}
          style={{ ...style, width: 300, maxHeight: 300, overflow: 'auto' }}
          className={`${className} dropdown-menu`}
        >
          <Form.Control
            autoFocus
            className="mx-3 my-2 w-auto"
            placeholder="Search vendors..."
            value={vendorSearch}
            onChange={(e) => setVendorSearch(e.target.value)}
          />
          <Dropdown.Divider />
          {filteredVendors.length === 0 ? (
            <Dropdown.Item disabled>No vendors found</Dropdown.Item>
          ) : (
            filteredVendors.map((vendor) => (
              <Dropdown.Item
                key={vendor.id}
                onClick={() => setSelectedVendor(vendor.id)}
                active={selectedVendor === vendor.id}
              >
                ({vendor.email})
              </Dropdown.Item>
            ))
          )}
        </div>
      );
    }
  );

  return (
    <Container fluid className="product-table form-card">
      <div className="header-with-btn mb-4">
        {/* <h2 className="admin-section-title">Inventory Items</h2> */}
        {role === ROLES.vendor && (
          <div className="d-flex align-items-center gap-3">
            <Dropdown>
              <Dropdown.Toggle as={CustomToggle} id="vendor-dropdown" />
              <Dropdown.Menu as={CustomMenu} />
            </Dropdown>
          </div>
        )}
        {role === ROLES.vendor && (
          <Button
            variant="primary"
            className="me-0"
            onClick={() => setShowModal(true)}
          >
            Add
          </Button>
        )}
      </div>

      <ActionStateContext.Provider value={new InventoryTableContext()}>
        {isLoading ? (
          <div>Loading inventory...</div>
        ) : (
          <Table
            columns={getFilteredHeaders({
              headers: InventoryTableHeaders,
              filterKey: role === ROLES.admin ? ['id'] : [],
            })}
            rows={inventoryItems}
            onAction={handleAction}
            isLoading={isLoading}
          />
        )}
      </ActionStateContext.Provider>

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
          }}
          assetId={assetId}
          assetName={assetName}
          inventoryItem={selectedItem}
        />
      )}
    </Container>
  );
}
