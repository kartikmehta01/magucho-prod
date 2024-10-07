import ConfirmationModal from '@/components/ConfirmationModal';
import InputWithActionable from '@/elements/InputWithActionable';
import { ROLES } from '@/features/authentication/types';
import { VENDOR_ASSET_BASE_PRICE } from '@/features/priceOptions/constant/price.validation';
import { isValidSubmit } from '@/features/priceOptions/constant/static';
import { BasePriceBodyData, basePriceUrl } from '@/features/priceOptions/types';
import { useEditBasePriceMutation } from '@/service/priceOptionApi';
import { AssestTypes, CommissionPricing } from '@/types';
import { yupResolver } from '@hookform/resolvers/yup';
import { mappedInfoDescription } from 'constants/static';
import useResponse from 'hooks/useResponse';
import { hasValidationRules } from 'lib/helper/functional';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

export default function AssetBasePricing({
  role,
  newAsset,
  assetId,
  typeOfAsset,
  setRefetch,
}: {
  role: ROLES;
  newAsset?: CommissionPricing;
  assetId: string;
  typeOfAsset: string;
  setRefetch: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [editBasePrice, response] = useEditBasePriceMutation();
  const [show, setShow] = useState<boolean>(false);
  const [externalError, setExternalError] = useState<string>('');

  useResponse({
    response: response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      setShow(false);
      setExternalError('');
      setRefetch(true);
    },
    handleErrorCallback: () => {
      setShow(false);
      setExternalError('');
      setValue('basePrice', newAsset?.basePrice);
    },
  });

  const {
    register,
    setValue,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(VENDOR_ASSET_BASE_PRICE),
    shouldFocusError: true,
    defaultValues: {
      basePrice: newAsset?.basePrice,
    },
  });

  useEffect(() => {
    if (newAsset) {
      setValue('basePrice', newAsset.basePrice);
    }
  }, [newAsset]);

  const submitHandler = handleSubmit(
    (bodyData: BasePriceBodyData | undefined) => {
      if (
        isValidSubmit(
          typeOfAsset,
          setExternalError,
          bodyData,
          newAsset,
          assetId,
        ) &&
        bodyData?.basePrice
      ) {
        if (show) {
          const url = basePriceUrl[typeOfAsset as AssestTypes].replace(
            '{id}',
            assetId,
          );
          editBasePrice({ url, basePrice: bodyData?.basePrice });
        } else {
          setShow(true);
        }
      } else {
        setShow(false);
      }
    },
  );

  const setPrevInputValue = useCallback((val: number) => {
    setValue('basePrice', val);
  }, []);

  return (
    <>
      <InputWithActionable
        name="basePrice"
        label="Regular Price(INR)"
        type="number"
        hoverTitle={mappedInfoDescription.PRE_DEFINED_PRICE_INFO.BASE_PRICE}
        placeholder="Regular Price"
        errors={errors}
        defaultValue={newAsset?.basePrice}
        register={register}
        setValue={setPrevInputValue}
        externalError={externalError}
        disabled={role === ROLES.admin}
        required={
          role === ROLES.vendor
            ? false
            : hasValidationRules('basePrice', VENDOR_ASSET_BASE_PRICE)
        }
        prevValue={newAsset?.basePrice ?? 0}
        handleSaveCallback={submitHandler}
        getValues={getValues}
        setExternalError={setExternalError}
      />
      <ConfirmationModal
        open={show}
        onYes={submitHandler}
        onClose={() => {
          setShow(false);
        }}
        onNoClick={() => {
          setShow(false);
        }}
        title="Regular Price Update"
        content="Are you sure you want to update Regular Price?"
      />
    </>
  );
}
