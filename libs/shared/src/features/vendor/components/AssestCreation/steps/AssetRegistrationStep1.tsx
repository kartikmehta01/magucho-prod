import { AssestTypes } from '@/types';
import { AssetCreateStepPageProps } from '@/features/vendor/types';
import AssetStep1Helper from './StepsHelper/AssetStep1Helper';
import { ProductDetails } from '@/features/product/types';
import ProductStep1Helper from './StepsHelper/ProductStep1Helper';

export default function AssetRegistrationStep1({
  next,
  cancle,
  setAssestId,
  assetDetails,
  typeOfAssest,
  reFetch,
  setModalOpen,
  modalOpen,
  isAssetApproved,
}: AssetCreateStepPageProps) {
  if (typeOfAssest === AssestTypes.PRODUCT) {
    return (
      <ProductStep1Helper
        next={next}
        cancle={cancle}
        setAssestId={setAssestId}
        assetDetails={assetDetails as ProductDetails}
        typeOfAssest={typeOfAssest}
        reFetch={reFetch}
        setModalOpen={setModalOpen}
        modalOpen={modalOpen}
        isAssetApproved={isAssetApproved}
      />
    );
  }
  return (
    <AssetStep1Helper
      next={next}
      cancle={cancle}
      setAssestId={setAssestId}
      assetDetails={assetDetails}
      typeOfAssest={typeOfAssest}
      reFetch={reFetch}
      setModalOpen={setModalOpen}
      modalOpen={modalOpen}
      isAssetApproved={isAssetApproved}
    />
  );
}
