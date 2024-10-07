'use client';

import { useState } from 'react';
import { AssestTypes } from '@/types';
import { useGetRefundPoliciesQuery } from '@/service/vendorApiServices/assetRefundPoilcy';
import useResponse from 'hooks/useResponse';
import { REFUND_URLS } from 'constants/endpoints';
import PolicyView from './PolicyView';

interface IRefundPolicyProps {
  slug: string;
  typeOfAsset: AssestTypes;
  isAlwaysShow?: boolean;
}

export default function RefundPolicy({
  typeOfAsset,
  slug,
  isAlwaysShow = false,
}: IRefundPolicyProps) {
  const [showAll, setShowAll] = useState<boolean>(false);
  const response = useGetRefundPoliciesQuery(
    {
      url: REFUND_URLS[typeOfAsset].replace(':slug', slug),
    },
    {
      skip: !typeOfAsset || !slug,
    },
  );

  const { data } = useResponse({
    response: response,
    isTransformedResponse: true,
    ShowErrorToast: true,
  });

  return (
    <PolicyView
      policyData={data}
      setShowAll={setShowAll}
      isAlwaysShow={isAlwaysShow}
      showAll={showAll}
    />
  );
}
