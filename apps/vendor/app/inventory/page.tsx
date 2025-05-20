'use client';

import { Container } from '@/React-Bootstrap';
import { ROLES } from '@/features/authentication/types';
import Inventory from '@/features/AssetDetails/components/Inventory';
import ViewToggle, { InventoryViewType } from '@/features/AssetDetails/components/Inventory/ViewToggle';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';

export default function InventoryPage() {
  const searchParams = useSearchParams();
  const [activeView, setActiveView] = useState<InventoryViewType>(() => {
    const viewParam = searchParams?.get('view')?.toUpperCase();
    return viewParam && Object.values(InventoryViewType).includes(viewParam as InventoryViewType) 
      ? viewParam as InventoryViewType 
      : InventoryViewType.LIST;
  });

  const handleViewChange = (view: InventoryViewType) => {
    setActiveView(view);
    const params = new URLSearchParams(window.location.search);
    params.set('view', view.toLowerCase());
    window.history.pushState(null, '', `?${params.toString()}`);
  };

  return (
    <Container fluid className="p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">Inventory Management</h4>
        <ViewToggle activeView={activeView} onViewChange={handleViewChange} />
      </div>
      <Inventory 
        role={ROLES.vendor} 
        view={activeView}
      />
    </Container>
  );
}
