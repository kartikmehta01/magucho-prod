import { Button, Form, Modal } from '@/React-Bootstrap';
import { useForm } from 'react-hook-form';
import Input from '@/elements/Input';
import { useState, useEffect } from 'react';
import Icon from '@/components/Icon';
import { 
  useCreateInventoryItemMutation,
  useUpdateInventoryItemMutation,
  VendorInventoryItemStatus
} from '@/service/vendorInventoryApi';
import { showToast } from '@/toast';
import Select from 'react-select';
import { useGetMentorsMutation } from '@/service/mentorApi';
import { MentorResp } from '../../../../Mentors/types/index';
import { useGetVendorsMutation, VendorResp } from '@/service/vendorApi';
import { ProductListingItem } from '@/features/product/types';

interface InventoryModalProps {
  show: boolean;
  onClose: () => void;
  inventoryItem?: any;
  metadata?: Record<string, any>;
  products: ProductListingItem[];
}

export default function InventoryModal({
  show,
  onClose,
  inventoryItem,
  metadata,
  products,
}: InventoryModalProps) {
  const [createInventoryItem] = useCreateInventoryItemMutation();
  const [updateInventoryItem] = useUpdateInventoryItemMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [selectedStatus, setSelectedStatus] = useState<VendorInventoryItemStatus>(
    inventoryItem?.status || VendorInventoryItemStatus.UNAVAILABLE
  );

  const [metadataFields, setMetadataFields] = useState<Array<{ key: string; value: string }>>(
    metadata ? Object.entries(metadata).map(([key, value]) => ({ key, value: String(value) })) : []
  );

  const [mentors, setMentors] = useState<MentorResp[]>([]);
  const [selectedMentor, setSelectedMentor] = useState<MentorResp | null>(null);
  const [vendors, setVendors] = useState<VendorResp[]>([]);
  const [selectedVendor, setSelectedVendor] = useState<VendorResp | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductListingItem | null>(
    products.find(p => p.id === inventoryItem?.productId) || null
  );
  
  const [getMentors] = useGetMentorsMutation();
  const [getVendors] = useGetVendorsMutation();

  useEffect(() => {
    getMentors({
      page: 1,
      limit: 1000
    }).unwrap()
      .then((response) => {
        setMentors(response.data || []);
      })
      .catch((err) => {
        console.error('Error fetching mentors:', err);
      });
  }, [getMentors]);

  useEffect(() => {
    if (mentors.length > 0 && inventoryItem?.assignedMentorId) {
      const mentor = mentors.find((m) => m.id === inventoryItem.assignedMentorId);
      setSelectedMentor(mentor || null);
    }
  }, [mentors, inventoryItem]);

  useEffect(() => {
    if (vendors.length > 0 && inventoryItem?.vendorId) {
      const vendor = vendors.find((v) => v.id === inventoryItem.vendorId);
      setSelectedVendor(vendor || null);
    }
  }, [vendors, inventoryItem]);

  useEffect(() => {
    getVendors({
      page: 1,
      limit: 1000
    }).unwrap()
      .then((response) => {
        setVendors(response.data || []);
      })
      .catch((err) => {
        console.error('Error fetching vendors:', err);
      });
  }, [getVendors]);

  const addMetadataField = () => {
    setMetadataFields([...metadataFields, { key: '', value: '' }]);
  };

  const removeMetadataField = (index: number) => {
    setMetadataFields(metadataFields.filter((_, i) => i !== index));
  };

  const handleMentorSelect = (selectedOption: any) => {
    setSelectedMentor(mentors.find((mentor) => mentor.id === selectedOption.value) || null);
  };

  const handleStatusChange = (selectedOption: any) => {
    setSelectedStatus(selectedOption.value);
  };

  const handleVendorSelect = (selectedOption: any) => {
    setSelectedVendor(vendors.find((vendor) => vendor.id === selectedOption.value) || null);
  };

  const handleProductSelect = (selectedOption: any) => {
    const product = products.find(p => p.id === selectedOption.value);
    setSelectedProduct(product || null);
  };

  const onSubmit = async (data: any) => {
    try {
      // Transform metadata array to object
      if (data.metadata) {
        const transformedMetadata = data.metadata.reduce((acc: Record<string, string>, field: any) => {
          if (field.key) {
            acc[field.key] = field.value;
          }
          return acc;
        }, {});
        data.metadata = transformedMetadata;
      }

      // Add mentor ID to the submission data
      const submissionData = {
        ...data,
        productId: selectedProduct?.id,
        productName: selectedProduct?.name,
        assignedMentorId: selectedMentor?.id,
        vendorId: selectedVendor?.id,
        status: selectedStatus
      };

      if (inventoryItem) {
        await updateInventoryItem({ 
          id: inventoryItem.id, 
          body: submissionData
        }).unwrap();
        showToast('Inventory updated successfully', 'success');
      } else {
        await createInventoryItem({ 
          productId: selectedProduct!.id, 
          body: {
            ...submissionData,
            vendorId: selectedVendor?.id
          }
        }).unwrap();
        showToast('Inventory created successfully', 'success');
      }
      onClose();
    } catch (error) {
      showToast('Error occurred', 'error');
    }
  };

  return (
    <Modal show={show} onHide={onClose}>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {inventoryItem ? 'Edit Inventory' : 'Add Inventory'}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Select Product</Form.Label>
            <Select
              options={products.map((product) => ({
                value: product.id,
                label: product.name,
              }))}
              value={
                selectedProduct
                  ? { value: selectedProduct.id, label: selectedProduct.name }
                  : null
              }
              onChange={handleProductSelect}
              placeholder="Select a product..."
              isClearable
            />
          </Form.Group>
          <Input
            type="string"
            label="Product Identifier (Unique Identifier for the product)"
            name="identifier"
            register={register}
            defaultValue={inventoryItem?.identifier}
            errors={errors}
            required={true}
          />

          <Input
            type="date"
            label="Available From"
            name="availableFrom"
            register={register}
            defaultValue={inventoryItem?.availableFrom ? new Date(inventoryItem.availableFrom).toISOString().split('T')[0] : ''}
            errors={errors}
            required={true}
          />

          <Input
            type="date"
            label="Available To"
            name="availableTo"
            register={register}
            defaultValue={inventoryItem?.availableTo ? new Date(inventoryItem.availableTo).toISOString().split('T')[0] : ''}
            errors={errors}
            required={true}
          />

          <Form.Group className="mb-3">
            <Form.Label>Assign Vendor</Form.Label>
            <Select
              options={vendors.map((vendor) => ({
                value: vendor.id,
                label: vendor.fullName + ' (' + vendor.email + ')',
              }))}
              value={
                selectedVendor
                  ? { value: selectedVendor.id, label: selectedVendor.fullName + ' (' + selectedVendor.email + ')' }
                  : null
              }
              onChange={handleVendorSelect}
              placeholder="Select a vendor..."
              isClearable
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Assign Mentor</Form.Label>
            <Select
              options={mentors.map((mentor) => ({
                value: mentor.id,
                label: mentor.fullName,
              }))}
              value={
                selectedMentor
                  ? { value: selectedMentor.id, label: selectedMentor.fullName }
                  : null
              }
              onChange={handleMentorSelect}
              placeholder="Select a mentor..."
              isClearable
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Select
              options={Object.values(VendorInventoryItemStatus).map((status) => ({
                value: status,
                label: status,
              }))}
              value={{ value: selectedStatus, label: selectedStatus }}
              onChange={handleStatusChange}
            />
          </Form.Group> 

          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <label className="form-label">Additional Information</label>
              <Button 
                variant="outline-primary" 
                size="sm" 
                onClick={addMetadataField}
                type="button"
              >
                + Add
              </Button>
            </div>

            {metadataFields.map((field, index) => (
              <div key={index} className="d-flex gap-2 mb-2 align-items-center">
                <Input
                  type="string"
                  placeholder="Name"
                  name={`metadata.${index}.key`}
                  register={register}
                  errors={errors}
                  required={true}
                  defaultValue={field.key}
                />
                <Input
                  type="string"
                  placeholder="Value"
                  name={`metadata.${index}.value`}
                  register={register}
                  errors={errors}
                  required={true}
                  defaultValue={field.value}
                />
                <Button
                  variant=""
                  size="sm"
                  onClick={() => removeMetadataField(index)}
                  type="button"
                  className="center-align align-self-baseline"
                >
                  <Icon name="DELETE" width={16} height={16} />
                </Button>
              </div>
            ))}
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button 
            variant="primary" 
            type="submit"
            className="modal-btn"
          >
            Save
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
