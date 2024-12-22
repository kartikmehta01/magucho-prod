'use client';

import { AssestTypes, AssetTabsType, StatusManagementAction } from '@/types';
import { SortByOrder, createAssetURL } from 'lib/helper/functional';
import { useCallback, useMemo } from 'react';

import AssetInfo from '@/features/AssetDetails/components/Info';
import AssetInfoHeader from './AssetInfoHeader';
import AssetRequest from '@/features/AssetDetails/components/AssetRequest';
import BookingRefundTable from '@/features/Booking/BookingRefund/BookingRefundTable';
import BookingTable from '@/features/Booking/BookingsTable';
import GenerateCertificate from '@/features/AssetDetails/components/Certificate';
import PriceOptionTable from '@/features/priceOptions/components/Pricing/PriceOptionTable';
import { ROLES } from '@/features/authentication/types';
import RatingTable from '@/features/rating/components/RatingTable';
import SlotOptionTable from '@/features/AssetDetails/components/Slots';
import TabberWithTitles from '../TabberWithTitles';
import VendorSchedule from '@/features/ui_v2/Schedule/VendorSchedule';
import { useGetAssetDetailsQuery } from '@/service/vendorApiServices/assetActionsManagement';
import Inventory from '@/features/AssetDetails/components/Inventory';
import ProductExperience from '@/features/AssetDetails/components/ProductExperience';
import { InventoryViewType } from '@/features/AssetDetails/components/Inventory/ViewToggle';

interface IAssetInformationProps {
  name: string;
  role: ROLES;
  assetType: AssestTypes;
  baseLink: string;
  slug: string;
}

const AssetInformation = ({
  name,
  role,
  assetType,
  baseLink,
  slug,
}: IAssetInformationProps) => {
  const getAssetUrl = useMemo(() => createAssetURL(assetType), [assetType]);
  const { data, refetch } = useGetAssetDetailsQuery({
    url: getAssetUrl,
    slug,
  });

  const assetData = useMemo(() => {
    if (data) {
      return {
        ...data,
        infoSections: SortByOrder(data?.infoSections),
      };
    }
  }, [data]);

  const productTabs = [
    AssetTabsType.info,
    // AssetTabsType.booking,
    AssetTabsType.inventory,
  ];

  const showTabs = useCallback(
    (tab: AssetTabsType): boolean => {
      let showTab = false;
      if (assetType === AssestTypes.PRODUCT && productTabs.includes(tab)) {
        showTab = true;
      } else if (assetType !== AssestTypes.PRODUCT) {
        showTab = true;
      }
      if (
        role === ROLES.vendor &&
        (assetData?.status === StatusManagementAction.APPROVED ||
        assetData?.status === StatusManagementAction.EXPIRED ||
        assetData?.status === StatusManagementAction.PUBLISHED ||
        assetData?.status === StatusManagementAction.UNLISTED)
      ) {
        return true && showTab;
      } else if (role === ROLES.admin) {
        return true && showTab;
      }
      return false;
    },
    [role, assetData],
  );

  const tabs = [
    {
      label: `${name} Info`,
      id: AssetTabsType.info,
      render: (): React.ReactNode => {
        return (
          <AssetInfo
            hideReviewRating={true}
            assetData={assetData}
            typeOfAsset={assetType}
          />
        );
      },
    },
    {
      label: 'Product Experience',
      id: AssetTabsType.product_experience,
      isVisible: assetType === AssestTypes.EXPERIENCE,
      render: (): React.ReactNode => {
        return <ProductExperience experienceId={assetData?.id as string} typeOfAsset={assetType} slug={slug} role={role} />;
      },
    },
    {
      label: 'Bookings',
      id: AssetTabsType.booking,
      isVisible: showTabs(AssetTabsType.booking),
      render: (): React.ReactNode => {
        return (
          <BookingTable
            role={role}
            assetId={assetData?.id}
            removeHeaderKey={['assetName', 'assetType', 'assetImage']}
          />
        );
      },
    },
    {
      label: 'Pricing Options',
      id: AssetTabsType.pricing_option,
      isVisible: showTabs(AssetTabsType.pricing_option),
      render: (): React.ReactNode => {
        return (
          <PriceOptionTable
            typeOfAsset={assetType}
            slug={slug}
            role={role}
            assetId={assetData?.id as string}
          />
        );
      },
    },
    {
      label: 'Slots',
      id: AssetTabsType.slot,
      isVisible: showTabs(AssetTabsType.slot),
      render: (): React.ReactNode => {
        return (
          <SlotOptionTable
            assetId={assetData?.id as string}
            typeOfAsset={assetType}
            slug={slug}
            role={role}
          />
        );
      },
    },
    {
      label: 'Schedule',
      id: AssetTabsType.schedule,
      isVisible: showTabs(AssetTabsType.schedule),
      render: (): React.ReactNode => {
        return (
          <VendorSchedule
            typeOfAsset={assetType}
            id={assetData?.id ?? ''}
            role={role}
            refetchAsset={refetch}
          />
        );
      },
    },
    {
      label: 'Sharing',
      id: AssetTabsType.sharing,
      isVisible: showTabs(AssetTabsType.sharing),
      render: (): React.ReactNode => {
        return <AssetRequest typeOfAsset={assetType} slug={slug} role={role} />;
      },
    },
    {
      label: 'Refunds',
      id: AssetTabsType.refunds,
      isVisible: showTabs(AssetTabsType.refunds),
      render: (): React.ReactNode => {
        return <BookingRefundTable assetId={assetData?.id} role={role} />;
      },
    },
    {
      label: 'Review & Ratings',
      id: AssetTabsType.review_rating,
      isVisible: showTabs(AssetTabsType.review_rating),
      render: (): React.ReactNode => {
        return (
          <RatingTable
            assetId={assetData?.id as string}
            typeOfAsset={assetType}
            role={role}
          />
        );
      },
    },
    {
      label: 'Certificate',
      id: AssetTabsType.certificate,
      isVisible:
        assetType === AssestTypes.TRAINING && showTabs(AssetTabsType.certificate),
      render: (): React.ReactNode => {
        return (
          <GenerateCertificate
            assetId={assetData?.id}
            assetType={assetType}
            assetName={assetData?.name as string}
            companyName={assetData?.companyName as string}
            role={role}
          />
        );
      },
    },
    // products section for only asset type experience
    {
      label: 'Inventory',
      id: AssetTabsType.inventory,
      isVisible: assetType === AssestTypes.PRODUCT,
      render: (): React.ReactNode => {
        return (
          <Inventory
            role={role}
            view={InventoryViewType.LIST}
          />
        );
      },
    },
  ];

  return (
    <TabberWithTitles
      header={
        <AssetInfoHeader
          name={name}
          role={role}
          assetData={assetData}
          assetType={assetType}
          refetch={refetch}
        />
      }
      id="assetsManagement"
      infoText={undefined}
      defaultActiveKey={AssetTabsType.info}
      baseLink={baseLink}
      tabs={tabs}
    />
  );
};
export default AssetInformation;
