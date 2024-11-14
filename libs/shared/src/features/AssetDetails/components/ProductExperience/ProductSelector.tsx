import { useEffect, useState } from 'react';
import { Modal, Button } from '@/React-Bootstrap';
import { useGetCompanyProductsMutation } from '../../../../store/apiServices/productExperienceApi';
import { ProductDetails } from '@/features/product/types';
import '@/assets/style/product-experience.scss';

interface ProductSelectorProps {
  onSelect: (productId: string) => void;
  onClose: () => void;
}

const ProductSelector = ({ onSelect, onClose }: ProductSelectorProps) => {
  const [products, setProducts] = useState<ProductDetails[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [getCompanyProducts, { data, isLoading }] = useGetCompanyProductsMutation();

  useEffect(() => {
    getCompanyProducts();
  }, []);

  useEffect(() => {
    if (data) {
      setProducts(data.data || []);
    }
  }, [data]);

  const handleSelect = () => {
    if (selectedProductId) {
      onSelect(selectedProductId);
    }
  };

  return (
    <Modal show={true} onHide={onClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Select a Product</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {isLoading ? (
          <div className="text-center p-4">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="product-list">
            {products.map((product: ProductDetails) => (
              <div
                key={product.id}
                className={`product-item p-3 mb-2 rounded cursor-pointer ${
                  selectedProductId === product.id ? 'selected' : ''
                }`}
                onClick={() => setSelectedProductId(product.id)}
              >
                <h4 className="mb-2">{product.name}</h4>
                {product.description}
              </div>
            ))}
          </div>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button 
          variant="primary" 
          onClick={handleSelect}
          disabled={!selectedProductId}
        >
          Select Product
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ProductSelector; 