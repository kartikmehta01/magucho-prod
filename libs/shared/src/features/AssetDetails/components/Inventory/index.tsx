import { Button, Container } from '@/React-Bootstrap';
import { Table } from '@/components/Table';
import { ROLES } from '@/features/authentication/types';
import { useState } from 'react';
import InventoryModal from '../modals/InventoryModal';
import { ActionStateContext } from '@/components/Table/ActionContext';
import { InventoryTableContext } from './InventoryContext';
import { getFilteredHeaders } from 'lib/helper/functional';
import { InventoryTableHeaders } from './Column';
import { InventoryItem, InventoryManagementAction } from '../../types';
import ConfirmationModal from '@/components/ConfirmationModal';
import { showToast } from '@/toast';
import { useDeleteInventoryItemMutation, useGetAllInventoryItemsQuery } from '@/service/vendorInventoryApi';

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

  const { data: rawInventoryItems, isLoading } = useGetAllInventoryItemsQuery(assetId);
  const [deleteInventoryItem] = useDeleteInventoryItemMutation();

  const inventoryItems: readonly InventoryItem[] = rawInventoryItems && Array.isArray(rawInventoryItems?.data)
    ? rawInventoryItems.data.map(item => ({
        ...item,
        name: assetName,
        createdAt: new Date(item.createdAt),
        updatedAt: new Date(item.updatedAt),
        bookingCount: item.bookingCount,
      }))
    : [];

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

  return (
    <Container fluid className="product-table form-card">
      <div className="header-with-btn mb-4">
        <h2 className="admin-section-title">Inventory Items</h2>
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
        <Table
          columns={getFilteredHeaders({
            headers: InventoryTableHeaders,
            filterKey: role === ROLES.admin ? ['id'] : [],
          })}
          rows={inventoryItems}
          onAction={handleAction}
          isLoading={isLoading}
        />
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
