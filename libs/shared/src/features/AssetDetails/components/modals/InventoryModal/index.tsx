import { Button, Form, Modal } from '@/React-Bootstrap';
import { useForm } from 'react-hook-form';
import Input from '@/elements/Input';
import { useState } from 'react';
import Icon from '@/components/Icon';
import { 
  useCreateInventoryItemMutation,
  useUpdateInventoryItemMutation 
} from '@/service/vendorInventoryApi';
import { showToast } from '@/toast';

interface InventoryModalProps {
  show: boolean;
  onClose: () => void;
  assetId: string;
  assetName: string;
  inventoryItem?: any;
  metadata?: Record<string, any>;
}

export default function InventoryModal({
  show,
  onClose,
  assetId,
  assetName,
  inventoryItem,
  metadata,
}: InventoryModalProps) {
  const [createInventoryItem] = useCreateInventoryItemMutation();
  const [updateInventoryItem] = useUpdateInventoryItemMutation();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [metadataFields, setMetadataFields] = useState<Array<{ key: string; value: string }>>(
    metadata ? Object.entries(metadata).map(([key, value]) => ({ key, value: String(value) })) : []
  );

  const addMetadataField = () => {
    setMetadataFields([...metadataFields, { key: '', value: '' }]);
  };

  const removeMetadataField = (index: number) => {
    setMetadataFields(metadataFields.filter((_, i) => i !== index));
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

      if (inventoryItem) {
        await updateInventoryItem({ 
          id: inventoryItem.id, 
          body: {...data, productId: assetId}
        }).unwrap();
        showToast('Inventory updated successfully', 'success');
      } else {
        await createInventoryItem({ 
          productId: assetId, 
          body: {...data, productId: assetId}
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
          <Input
            type="string"
            label="Product Name"
            name="name"
            value={assetName}
            disabled={true}
            register={register}
            errors={errors}
            required={true}
          />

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
          <Button variant="primary" type="submit">
            Save
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
