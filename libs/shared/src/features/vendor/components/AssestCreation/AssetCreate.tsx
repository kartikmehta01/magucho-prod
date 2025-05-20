'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { ASSET_CREATEION_STEPPER } from 'constants/static';
import { AssestTypes } from '@/types';
import AssetRegistrationStep1 from './steps/AssetRegistrationStep1';
import AssetRegistrationStep2 from './steps/AssetRegistrationStep2';
import AssetRegistrationStep3 from './steps/AssetRegistrationStep3';
import AssetRegistrationStep4 from './steps/AssetRegistrationStep4';
import AssetRegistrationStep5 from './steps/AssetRegistrationStep5';
import { ExperienceDetails } from '@/features/experience/types';
import { ProductDetails } from '@/features/product/types';
import { TrainingDetails } from '@/features/training/types';
import { VENDOR_ENDPOINTS } from '../../../../constants/endpoints';
import { useGetExperienceDetailsMutation } from '@/service/experienceApi';
import { useGetProductDetailsMutation } from '@/service/productApi';
import { useGetTrainingDetailsMutation } from '@/service/trainingApi';

export enum Steps {
  step1 = 'STEP1',
  step2 = 'STEP2',
  step3 = 'STEP3',
  step4 = 'STEP4',
  step5 = 'STEP5',
}

type AssetCreatePageProps = {
  title: string;
  typeOfAssest: AssestTypes;
};

export default function AssetCreate({
  title,
  typeOfAssest,
}: AssetCreatePageProps) {
  const [getTrainingDetails, response] = useGetTrainingDetailsMutation();
  const [getExperienceDetails, responseExp] = useGetExperienceDetailsMutation();
  const [getProductDetails, responsePro] = useGetProductDetailsMutation();
  const [activeStep, setActiveStep] = useState<string>(Steps.step1);
  const [assetId, setAssestId] = useState<string | null>(null);
  const [slug, setSlug] = useState<string | null>(null);
  const [callAgain, setCallAgain] = useState<boolean>(false);
  const [assetDetails, setAssestDetails] = useState<
    TrainingDetails | ExperienceDetails | ProductDetails | undefined
  >();
  const [approvedAssetModal, setApproovedAssetModal] = useState<boolean>(false);
  const router = useRouter();
  const pagePath = usePathname();
  const searchParams = useSearchParams();

  const step = searchParams?.get('step');
  const activeSlug = searchParams?.get('assetId');

  useEffect(() => {
    if (step) {
      setActiveStep(step);
    }
    if (activeSlug && typeOfAssest === AssestTypes.TRAINING) {
      setSlug(activeSlug);
      getTrainingDetails({ slug: activeSlug });
    }

    if (activeSlug && typeOfAssest === AssestTypes.EXPERIENCE) {
      setSlug(activeSlug);
      getExperienceDetails({ slug: activeSlug });
    }
    if (activeSlug && typeOfAssest === AssestTypes.PRODUCT) {
      setSlug(activeSlug);
      getProductDetails({ slug: activeSlug });
    }
  }, [searchParams]);

  useEffect(() => {
    const step = searchParams?.get('step');
    const activeSlug = searchParams?.get('assetId');
    if (callAgain) {
      if (step) {
        setActiveStep(step);
      }
      if (activeSlug && typeOfAssest === AssestTypes.TRAINING) {
        setSlug(activeSlug);
        getTrainingDetails({ slug: activeSlug });
      }

      if (activeSlug && typeOfAssest === AssestTypes.EXPERIENCE) {
        setSlug(activeSlug);
        getExperienceDetails({ slug: activeSlug });
      }
      if (activeSlug && typeOfAssest === AssestTypes.PRODUCT) {
        setSlug(activeSlug);
        getProductDetails({ slug: activeSlug });
      }
      setCallAgain(false);
    }
  }, [callAgain]);

  useEffect(() => {
    if (response.isSuccess) {
      setAssestDetails(response?.data?.data);
      setAssestId(response?.data?.data?.id || '');
    }
    if (responseExp.isSuccess) {
      setAssestDetails(responseExp?.data?.data);
      setAssestId(responseExp?.data?.data?.id || '');
    }
    if (responsePro.isSuccess) {
      setAssestDetails(responsePro?.data?.data);
      setAssestId(responsePro?.data?.data?.id || '');
    }
  }, [response, responseExp, responsePro]);

  useEffect(() => {
    let currentPath = pagePath + '?step=' + activeStep;
    if (slug) {
      currentPath = currentPath + '&assetId=' + slug;
    }
    router.push(currentPath);
  }, [activeStep, router, pagePath, slug]);

  const Cancel = useCallback(() => {
    router.push(`${VENDOR_ENDPOINTS.ASSET_MANAGMENT.HOME}?activeTab=${typeOfAssest}`);
  }, [router, typeOfAssest]);

  const next = useCallback(
    (step: string) => {
      setActiveStep(step);
      if (slug) {
        setAssestId(slug);
      }
    },
    [slug],
  );

  useEffect(() => {
    if (assetDetails && assetDetails.status === 'PUBLISHED') {
      switch (typeOfAssest) {
        case AssestTypes.PRODUCT:
          router.push(VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCTS);
          break;
        case AssestTypes.EXPERIENCE:
          router.push(VENDOR_ENDPOINTS.ASSET_MANAGMENT.EXPIRIENCES);
          break;
        case AssestTypes.TRAINING:
          router.push(VENDOR_ENDPOINTS.ASSET_MANAGMENT.TRAININGS);
          break;
        default:
          break;
      }
    }
  }, [assetDetails?.status]);

  const isAssetApproved = () => {
    if (approvedAssetModal) {
      setApproovedAssetModal(false);
      return false;
    }
    if (assetDetails?.isApproved) {
      setApproovedAssetModal(true);
      return true;
    }
    return false;
  };

  return (
    <div className="registration-form">
      <div className="top-content">
        <h4 className="page-title">
          {ASSET_CREATEION_STEPPER.title[typeOfAssest as AssestTypes]}
        </h4>
        <p>
          {
            ASSET_CREATEION_STEPPER.descriptionOfEachStep[
              typeOfAssest as AssestTypes
            ][activeStep as Steps].description
          }
        </p>
      </div>
      {activeStep === Steps.step1 && (
        <AssetRegistrationStep1
          setAssestId={setSlug}
          cancle={Cancel}
          assetId={assetId}
          typeOfAssest={typeOfAssest}
          assetDetails={assetDetails}
          next={() => next(Steps.step2)}
          reFetch={setCallAgain}
          setModalOpen={setApproovedAssetModal}
          modalOpen={approvedAssetModal}
          isAssetApproved={isAssetApproved}
        />
      )}
      {activeStep === Steps.step2 && (
        <AssetRegistrationStep2
          cancle={Cancel}
          assetId={assetId}
          setActiveStep={setActiveStep}
          assetDetails={assetDetails}
          typeOfAssest={typeOfAssest}
          next={() => next(Steps.step3)}
          pre={() => next(Steps.step1)}
          reFetch={setCallAgain}
          setModalOpen={setApproovedAssetModal}
          modalOpen={approvedAssetModal}
          isAssetApproved={isAssetApproved}
          slug={slug}
        />
      )}
      {activeStep === Steps.step3 && (
        <AssetRegistrationStep3
          cancle={Cancel}
          setActiveStep={setActiveStep}
          assetId={assetId}
          typeOfAssest={typeOfAssest}
          assetDetails={assetDetails}
          next={() => next(Steps.step4)}
          pre={() => next(Steps.step2)}
          reFetch={setCallAgain}
          setModalOpen={setApproovedAssetModal}
          modalOpen={approvedAssetModal}
          isAssetApproved={isAssetApproved}
        />
      )}
      {activeStep === Steps.step4 && (
        <AssetRegistrationStep4
          cancle={Cancel}
          assetId={assetId}
          setActiveStep={setActiveStep}
          typeOfAssest={typeOfAssest}
          assetDetails={assetDetails}
          pre={() => next(Steps.step3)}
          next={() => next(Steps.step5)}
          reFetch={setCallAgain}
          setModalOpen={setApproovedAssetModal}
          modalOpen={approvedAssetModal}
          isAssetApproved={isAssetApproved}
        />
      )}
      {activeStep === Steps.step5 && (
        <AssetRegistrationStep5
          cancle={Cancel}
          assetId={assetId}
          setActiveStep={setActiveStep}
          typeOfAssest={typeOfAssest}
          assetDetails={assetDetails}
          pre={() => next(Steps.step4)}
          reFetch={setCallAgain}
          setModalOpen={setApproovedAssetModal}
          modalOpen={approvedAssetModal}
          isAssetApproved={isAssetApproved}
        />
      )}
    </div>
  );
}
