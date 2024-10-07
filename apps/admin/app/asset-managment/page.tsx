'use client';

import 'assets/style/vendor-styles';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import { AssestTypes } from '@/types';
import ExperienceTableListing from '@/features/experience/components/ExperienceTableListing';
// import ProductTableListing from '@/features/product/components/ProductTableListing';
import { ROLES } from '@/features/authentication/types';
import TabberWithTitles from '@/components/TabberWithTitles';
import TrainingTableListing from '@/features/training/components/TrainingTableListing';
import { useGetCategoryOptionsMutation } from '@/service/categoryApi';
import useResponse from 'hooks/useResponse';
import { useEffect } from 'react';

export default function AssetManagment() {
  const [getCategoryOptions, response] = useGetCategoryOptionsMutation();

  const { data } = useResponse({
    response: response,
    ShowErrorToast: true,
  });

  useEffect(() => {
    getCategoryOptions({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tabs = [
    {
      label: AssestTypes.EXPERIENCE,
      id: AssestTypes.EXPERIENCE,
      render: (): React.ReactNode => {
        return (
          <ExperienceTableListing categoryOptions={data} role={ROLES.admin} />
        );
      },
    },
    // {
    //   label: AssestTypes.PRODUCT,
    //   id: AssestTypes.PRODUCT,
    //   render: (): React.ReactNode => {
    //     return <ProductTableListing role={ROLES.admin} />;
    //   },
    // },
    {
      label: AssestTypes.TRAINING,
      id: AssestTypes.TRAINING,
      render: (): React.ReactNode => {
        return (
          <TrainingTableListing categoryOptions={data} role={ROLES.admin} />
        );
      },
    },
  ];

  return (
    <TabberWithTitles
      title="Asset Management"
      id="assetsManagement"
      defaultActiveKey={AssestTypes.EXPERIENCE}
      baseLink={ADMIN_ENDPOINTS.ASSET_MANAGMENT.HOME}
      tabs={tabs}
    />
  );
}
