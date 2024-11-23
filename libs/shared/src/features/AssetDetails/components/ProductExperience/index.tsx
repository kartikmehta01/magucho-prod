import { AssestTypes, AssetTabsType } from '@/types';
import { Button, Col, Container, Row } from '@/React-Bootstrap';
import { useEffect, useState } from 'react';
import { ROLES } from '@/features/authentication/types';
import { showToast } from '@/toast';
import ProductSelector from './ProductSelector';
import { InventoryItem } from '../../types';
import { 
  useGetExperienceProductMutation, 
  useAddProductToExperienceMutation,
  useUpdateProductExperienceMutation,
  ProductExperienceResponse
} from '../../../../store/apiServices/productExperienceApi';
import Link from 'next/link';
import { VENDOR_ENDPOINTS } from 'constants/endpoints';

type ProductExperienceProps = {
  typeOfAsset: AssestTypes;
  slug: string;
  experienceId: string;
  role: ROLES;
  activeTab?: AssetTabsType | string;
};

const ProductExperience = ({
  experienceId,
  typeOfAsset,
  slug,
  role,
  activeTab,
}: ProductExperienceProps) => {
  const [selectedProduct, setSelectedProduct] = useState<ProductExperienceResponse | null>(null);
  const [showSelector, setShowSelector] = useState(false);
  const [primaryPincodes, setPrimaryPincodes] = useState<string[]>([]);
  const [secondaryPincodes, setSecondaryPincodes] = useState<string[]>([]);

  const [getAssetProduct, { data: productData, isLoading }] = useGetExperienceProductMutation();
  const [addAssetProduct, { isLoading: isAdding }] = useAddProductToExperienceMutation();
  const [updateExperience, { isLoading: isUpdating }] = useUpdateProductExperienceMutation();

  useEffect(() => {
    if (experienceId) {
      getAssetProduct({ experienceId });
    }
  }, [experienceId]);

  useEffect(() => {
    console.log('productData', productData);
    if (productData?.data && productData?.data?.product) {
      setSelectedProduct(productData.data);
      setPrimaryPincodes(productData.data?.primaryPincodes || []);
      setSecondaryPincodes(productData.data?.secondaryPincodes || []);
    }
  }, [productData]);

  const handleAddProduct = async (productId: string) => {
    try {
      await addAssetProduct({ experienceId, productId });
      showToast('Product added successfully', 'success');
      setShowSelector(false);
      getAssetProduct({ experienceId }); // Refresh the product data
    } catch (error) {
      showToast('Failed to add product', 'error');
    }
  };

  const handleUpdatePincodes = async () => {
    try {
      await updateExperience({ 
        experienceId, 
        primaryPincodes,
        secondaryPincodes
      });
      showToast('Pincodes updated successfully', 'success');
    } catch (error) {
      showToast('Failed to update pincodes', 'error');
    }
  };

  const handlePincodeChange = (value: string, type: 'primary' | 'secondary') => {
    const pincodes = value.split(',').map(pin => pin.trim()).filter(pin => pin);
    if (type === 'primary') {
      setPrimaryPincodes(pincodes);
    } else {
      setSecondaryPincodes(pincodes);
    }
  };

  return (
    <div>
      <Container fluid className="product-table form-card">
        <div className="header-with-btn mb-4">
          <h2 className="admin-section-title">Product</h2>
          {role !== ROLES.admin && !selectedProduct && (
            <Button
              variant="primary"
              className="me-0"
              onClick={() => setShowSelector(true)}
            >
              Add Product
            </Button>
          )}
        </div>

        {isLoading ? (
          <div>Loading...</div>
        ) : selectedProduct ? (
          <Row>
            <Col lg={12}>
              <div className="product-details">
                <Row>
                  <Col md={3} className="d-flex" style={{ alignItems: 'center', paddingLeft: 30, paddingRight: 20 }}>
                    <img style={{ borderRadius: 10 }} width={200} src={selectedProduct?.product.images[0]?.publicUrl} alt={selectedProduct?.product?.name} className="product-image" />
                  </Col>
                  <Col md={9} style={{ paddingLeft: 20, paddingRight: 20 }}>
                    <Link href={ VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.info.replace(':slug', selectedProduct?.product?.slug)} target="_blank">
                      <h3>{selectedProduct?.product?.name}</h3>
                    </Link>
                    <p>{selectedProduct?.product?.shortDescription}</p>
                  </Col>
                </Row>
                <div className="mt-4">
                  <h2 className="admin-section-title">Delivery Locations</h2>
                  <br />
                  <Row className="g-3">
                    <Col md={6}>
                      <label className="form-label">Primary Pincodes (comma-separated)</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue={primaryPincodes.join(', ')}
                        onChange={(e) => handlePincodeChange(e.target.value, 'primary')}
                        placeholder="Enter primary pincodes (e.g., 123456, 789012)"
                      />
                    </Col>
                    <Col md={6}>
                      <label className="form-label">Secondary Pincodes (comma-separated)</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue={secondaryPincodes.join(', ')}
                        onChange={(e) => handlePincodeChange(e.target.value, 'secondary')}
                        placeholder="Enter secondary pincodes (e.g., 123456, 789012)"
                      />
                    </Col>
                    <Col md={12}>
                      <Button 
                        variant="primary" 
                        onClick={handleUpdatePincodes}
                        disabled={isUpdating}
                        className="modal-btn"
                      >
                        {isUpdating ? 'Updating...' : 'Update Pincodes'}
                      </Button>
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        ) : (
          <div>No product added for this experience.</div>
        )}

        {showSelector && (
          <ProductSelector
            onSelect={handleAddProduct}
            onClose={() => setShowSelector(false)}
          />
        )}
      </Container>
    </div>
  );
};

export default ProductExperience;
