'use client';

import { Container } from '@/React-Bootstrap';
import { ROLES } from '@/features/authentication/types';
import Inventory from '@/features/AssetDetails/components/Inventory';
import { useSearchParams } from 'next/navigation';

export default function InventoryPage() {
  const searchParams = useSearchParams();
  const assetId = searchParams.get('assetId') || '';
  const assetName = searchParams.get('assetName') || '';

  return (
    <Container fluid className="p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">Inventory Management</h4>
      </div>
      <Inventory 
        role={ROLES.vendor} 
        assetId={assetId}
        assetName={assetName}
      />
    </Container>
  );
}

