import React, { memo, useCallback, useEffect, useState, useMemo } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Select from 'react-select';
import { BookedAssetResp } from '../../types';
import { useFetchInventoryItemsMutation } from '@/service/vendorInventoryApi';
import { useUpdateInventoryInBookingMutation } from '@/service/bookingApi';
import Checkbox from '@/elements/CheckBox';
import debounce from 'lodash/debounce';

type UpdateInventoryModalProps = {
  show: boolean;
  onHide: () => void;
  booking: BookedAssetResp;
  updateRefetch: () => void;
};

interface InventoryOption {
  value: string;
  label: string;
  vendorName: string;
  vendorEmail: string;
  vendorId: string;
}

const UpdateInventoryModal = memo(({ show, onHide, booking, updateRefetch }: UpdateInventoryModalProps) => {
  const [selectedInventory, setSelectedInventory] = useState<InventoryOption | null>(null);
  const [updateMentor, setUpdateMentor] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [fetchInventoryItems, { data: inventoryData, isLoading }] = useFetchInventoryItemsMutation();

  // Create debounced search function
  const debouncedSearch = useMemo(
    () =>
      debounce((searchValue: string) => {
        const queryArgs = {
          limit: 10,
          page: 1,
          where: JSON.stringify({
            productName: booking.assetName || null,
            ...(searchValue && { identifier: `$like${searchValue}` })
          })
        };
        fetchInventoryItems(queryArgs);
      }, 300),
    [fetchInventoryItems, booking.assetName]
  );

  // Initial fetch
  useEffect(() => {
    const queryArgs = {
      limit: 10,
      page: 1,
      where: JSON.stringify({
        productName: booking.assetName || null
      })
    };
    fetchInventoryItems(queryArgs);
  }, [fetchInventoryItems, booking.assetName]);

  // Handle search input changes
  const handleInputChange = useCallback((inputValue: string) => {
    setSearchTerm(inputValue);
    debouncedSearch(inputValue);
  }, [debouncedSearch]);

  const [updateInventory, { isLoading: isUpdating }] = useUpdateInventoryInBookingMutation();

  const handleSelectChange = useCallback((selectedOption: any) => {
    setSelectedInventory(selectedOption);
  }, []);

  const handleConfirm = useCallback(async () => {
    if (selectedInventory) {
      try {
        await updateInventory({
          bookingNumber: booking.bookingNumber,
          vendorId: selectedInventory.vendorId,
          inventoryIdentifier: selectedInventory.value,
          updateMentor
        }).unwrap();
        updateRefetch();
        onHide();
      } catch (error) {
        console.error('Error updating inventory:', error);
      }
    }
  }, [selectedInventory, updateMentor, booking.bookingNumber, updateRefetch, onHide, updateInventory]);

  const inventoryOptions: InventoryOption[] = inventoryData?.data?.map((item: any) => ({
    value: item.identifier,
    label: `${item.identifier}`,
    vendorName: item.vendorName,
    vendorEmail: item.vendorEmail,
    vendorId: item.vendorId
  })) || [];

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  return (
    <Modal show={show} onHide={onHide} centered className="update-inventory-modal">
      <Modal.Header closeButton>
        <Modal.Title>Update Inventory</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group controlId="inventory-select">
            <Form.Label>Select Inventory</Form.Label>
            <Select
              options={inventoryOptions}
              value={selectedInventory}
              onChange={handleSelectChange}
              onInputChange={handleInputChange}
              inputValue={searchTerm}
              placeholder="Search inventory..."
              isLoading={isLoading}
              filterOption={() => true} // Disable client-side filtering
              isSearchable={true}
              formatOptionLabel={({ label, vendorName, vendorEmail }) => (
                <div>
                  <div>{label}</div>
                  <small style={{ color: '#666' }}>
                    {vendorName} ({vendorEmail})
                  </small>
                </div>
              )}
            />
          </Form.Group>
          
          <Form.Group className="mt-3">
            <Checkbox
              id="update-mentor"
              name="update-mentor"
              label="Update mentor assignment"
              checked={updateMentor}
              onChange={(e: any) => setUpdateMentor(e.target.checked)}
            />
          </Form.Group>

          {booking.inventoryIdentifier && (
            <p className="existing-inventory mt-3">
              Current inventory: <strong>{booking.inventoryIdentifier}</strong>
            </p>
          )}
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button 
          className="modal-btn"
          variant="secondary" 
          onClick={onHide}
          disabled={isUpdating}
        >
          Cancel
        </Button>
        <Button
          className="modal-btn"
          variant="primary"
          onClick={handleConfirm}
          disabled={!selectedInventory || isUpdating}
        >
          {isUpdating ? 'Updating...' : 'Confirm'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
});

export default UpdateInventoryModal;
