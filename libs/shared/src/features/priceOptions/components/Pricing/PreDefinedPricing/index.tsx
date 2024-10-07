import Input from '@/elements/Input';
import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { ADMIN_PREDEFINED_PRICE } from '../../../constant/price.validation';
import { AssestTypes, CommissionPricing } from '@/types';
import { Col, Row } from '@/React-Bootstrap';
import { ROLES } from '@/features/authentication/types';
import {
  useGetCommissionMutation,
  useUpdateCommissionMutation,
} from '@/service/priceOptionApi';
import { commissionUrl } from '@/features/priceOptions/types';
import { hasValidationRules } from 'lib/helper/functional';
import AssetBasePricing from './AssetBasePricing';
import { getChangedFields } from '@/features/BankingDetails/constants/functional';
import { mergeObjects } from '@/features/priceOptions/constant/static';
import useResponse from 'hooks/useResponse';
import { mappedInfoDescription } from 'constants/static';

export default function PreDefinedPricing({
  role,
  isSubmit,
  handleIsSubmit,
  typeOfAsset,
  assetId,
}: {
  role: ROLES;
  typeOfAsset: AssestTypes | string;
  isSubmit: boolean;
  assetId: string;
  handleIsSubmit: (value: boolean) => void;
}) {
  const [newAsset, setNewAsset] = useState<CommissionPricing>();
  const [refetch, setRefetch] = useState<boolean>(false);
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(ADMIN_PREDEFINED_PRICE),
    shouldFocusError: true,
  });
  const [getCommision, response] = useGetCommissionMutation();
  const [updateCommision, updateResponse] = useUpdateCommissionMutation();
  function getUrl(typeOfAsset: AssestTypes | string) {
    if (typeof typeOfAsset === 'string' && typeOfAsset in commissionUrl) {
      return commissionUrl[typeOfAsset as AssestTypes];
    }
  }

  useResponse({
    response: updateResponse,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      const newObj = mergeObjects(newAsset, updateResponse?.data?.data);
      setNewAsset(newObj);
    },
  });

  const submitHandler = handleSubmit((bodyData) => {
    const url = getUrl(typeOfAsset);
    const changedData = getChangedFields(
      newAsset,
      bodyData as CommissionPricing,
    );
    if (changedData) {
      delete changedData?.tax;
    }
    if (
      url &&
      bodyData &&
      assetId &&
      newAsset?.basePrice &&
      changedData &&
      Object.keys(changedData).length > 0
    ) {
      updateCommision({
        url: url,
        body: { ...changedData } as CommissionPricing,
        id: assetId,
      });
    }
  });

  useEffect(() => {
    if (isSubmit) {
      submitHandler();
      handleIsSubmit(false);
    }
  }, [isSubmit]);

  useEffect(() => {
    const url = getUrl(typeOfAsset);
    if (url && assetId) {
      getCommision({ url, id: assetId });
    }
  }, [typeOfAsset, assetId]);

  useEffect(() => {
    if (newAsset?.commission) {
      setValue('minPrice', newAsset.minPrice);
      setValue('maxPrice', newAsset.maxPrice);
      setValue('commission', newAsset.commission);
      setValue('basePrice', newAsset.basePrice);
    }
  }, [newAsset]);

  useEffect(() => {
    const url = getUrl(typeOfAsset);
    if (url && assetId && refetch) {
      getCommision({ url, id: assetId });
      setRefetch(false);
    }
  }, [refetch]);

  useEffect(() => {
    if (response.isSuccess) {
      setNewAsset(response.data.data);
    }
  }, [response]);

  return (
    <div>
      <Row>
        <Col md={4}>
          <Input
            name="minPrice"
            label="Min Price(INR)"
            type="number"
            hoverTitle={mappedInfoDescription.PRE_DEFINED_PRICE_INFO.MIN_PRICE}
            placeholder="Minimum Price"
            disabled={role === ROLES.vendor}
            errors={errors}
            register={register}
            defaultValue={newAsset?.minPrice}
            required={
              role === ROLES.vendor
                ? false
                : hasValidationRules('minPrice', ADMIN_PREDEFINED_PRICE)
            }
          />
        </Col>
        <Col md={4}>
          <Input
            name="maxPrice"
            label="Max Price(INR)"
            type="number"
            placeholder="Maximum Price"
            disabled={role === ROLES.vendor}
            errors={errors}
            register={register}
            defaultValue={newAsset?.maxPrice}
            hoverTitle={mappedInfoDescription.PRE_DEFINED_PRICE_INFO.MAX_PRICE}
            required={
              role === ROLES.vendor
                ? false
                : hasValidationRules('maxPrice', ADMIN_PREDEFINED_PRICE)
            }
          />
        </Col>
        <Col md={4}>
          <Input
            name="commission"
            label="Platform Commission in %"
            type="number"
            hoverTitle={
              mappedInfoDescription.PRE_DEFINED_PRICE_INFO.PLATFORM_COMMISSION
            }
            placeholder="Platform Commission"
            disabled={role === ROLES.vendor}
            errors={errors}
            defaultValue={newAsset?.commission}
            register={register}
            required={
              role === ROLES.vendor
                ? false
                : hasValidationRules('commission', ADMIN_PREDEFINED_PRICE)
            }
          />
        </Col>
        {newAsset?.tax?.label && (
          <Col md={4}>
            <Input
              name="tax"
              label="Tax"
              type="string"
              hoverTitle={mappedInfoDescription.PRE_DEFINED_PRICE_INFO.TAX}
              placeholder="Applicable Tax"
              disabled={true}
              errors={errors}
              defaultValue={newAsset?.tax?.label ?? ''}
              register={register}
              required={false}
            />
          </Col>
        )}
        <Col md={4}>
          <AssetBasePricing
            role={role}
            newAsset={newAsset}
            assetId={assetId}
            typeOfAsset={typeOfAsset}
            setRefetch={setRefetch}
          />
        </Col>
      </Row>
    </div>
  );
}
