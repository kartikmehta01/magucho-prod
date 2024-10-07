import {
  CompanyDetailsType,
  CompanyType,
  LogoType,
  TypeOfOgranisation,
  VendorDetails,
} from '@/features/VendorCreation/types';
import {
  CompanyUpdateDetailsType,
  useUpdateCompanyDetailsMutation,
} from '@/service/adminApiServices/vendorOnboarding';
import {
  filterEditableFields,
  removePreviewBeforeUploadCall,
} from 'lib/helper/functional';
import { memo, useCallback, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import ConfirmationModal from '@/components/ConfirmationModal';
import { CookieValueTypes } from 'cookies-next';
import { ImageUpload } from 'types/image';
import { OperationType } from '@/types';
import { PHONE_NUMBER_UPDATE_CONTENT } from 'constants/static';
import { PROFILE_INFO_STEP_1 } from 'constants/vendor.validations';
import { ProfileIfoStepPageProps } from '../types';
import { ROLES } from '@/features/authentication/types';
import StepperFooter from '@/components/StepperFooter';
import { User } from 'types/user';
import VendorOnboardingFormStep1 from '@/components/VendorOnboardingForm/Step1';
import { buttonTypes } from '@/features/vendor/types';
import { findChangedProperties } from '../../constants';
import { getS3AssetuploadURL } from '@/service/awsUploadAxios';
import { loginUser } from '@/segments/loggedInUser.Slice';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { yupResolver } from '@hookform/resolvers/yup';
import { BGTILE } from '@/assets/images';

export interface ProfileInfoStepsProps {
  pre?(): void;
  next?(): void;
  type?: buttonTypes;
  cancle(): void;
  vendorId?: string | CookieValueTypes;
  companyId?: string;
  editableFeilds?: string[];
  typeofOrganisation?: TypeOfOgranisation;
  vendorDetails?: VendorDetails | User;
  companyDetails?: CompanyType;
  is_submit?: boolean;
  setRefetch?: (value: boolean) => void;
  setEdit?: (value: boolean) => void;
  IsFooterDisabled?: boolean;
  isOnlySignature?: boolean;
  role?: ROLES;
}
const ProfileInfoStep1 = memo(
  ({
    next,
    companyDetails,
    companyId,
    editableFeilds,
    typeofOrganisation,
    is_submit,
    setRefetch,
    setEdit,
    IsFooterDisabled = false,
    isOnlySignature,
  }: ProfileInfoStepsProps) => {
    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
    const [updateCompanyDetails, updateResponse] =
      useUpdateCompanyDetailsMutation();
    const [image, setImage] = useState<LogoType | null>(null);
    const [signature, setSignatureImage] = useState<LogoType | null>(null);
    const {
      register,
      handleSubmit,
      setValue,
      getValues,
      formState: { errors },
    } = useForm({
      resolver: yupResolver(PROFILE_INFO_STEP_1),
      shouldFocusError: true,
    });
    const { user } = useAppSelector((state) => state.loggedInUser);
    const [show, setShow] = useState<boolean>(false);
    const [isNameUpdated, setIsNameUpdated] = useState<boolean>(false);
    const [body, setBody] = useState<CompanyUpdateDetailsType>();
    const [sigLoading, setSigLoading] = useState<boolean>(false);
    const dispatch = useAppDispatch();

    const handleSubmitHandler = handleSubmit((bodyData) => {
      const tempLogo = bodyData?.logo?.[0] as LogoType;
      const newLogoField = tempLogo
        ? removePreviewBeforeUploadCall(tempLogo)
        : null;
      const tempSignture = bodyData?.signature?.[0] as LogoType;
      const newSignatureField = tempSignture
        ? removePreviewBeforeUploadCall(tempSignture)
        : null;
      const { email, logo, ...newBodyData } = bodyData;
      let updatedLogo: LogoType = {} as LogoType;
      let updatedSignature: LogoType = {} as LogoType;
      if (newLogoField) {
        const { isPrimary, groupTag, actionType, ...updateFeildLogo } =
          newLogoField;
        updatedLogo = updateFeildLogo;
      }
      if (newSignatureField) {
        const {
          isPrimary,
          groupTag,
          actionType,
          alt,
          publicUrl,
          ...updateFeildSignature
        } = newSignatureField;
        updatedSignature = updateFeildSignature as LogoType;
      }
      if (
        !updatedSignature?.fileName &&
        Object.keys(
          findChangedProperties(companyDetails, {
            ...newBodyData,
            logo: updatedLogo,
            signature: updatedSignature,
            website: bodyData?.website ? bodyData?.website : null,
          }),
        ).length === 0 &&
        next
      ) {
        next();
        return;
      } else if (
        Object.keys(
          findChangedProperties(companyDetails, {
            ...newBodyData,
            logo: updatedLogo,
            signature: updatedSignature,
            website: bodyData?.website ? bodyData?.website : null,
          }),
        ).includes('name') &&
        typeofOrganisation === TypeOfOgranisation.INDIVIDUAL
      ) {
        setIsNameUpdated(true);
      }
      let newJsonBodyData = {
        CompanyDetails: findChangedProperties(companyDetails, {
          ...newBodyData,
          logo: updatedLogo,
          website: bodyData?.website ? bodyData?.website : null,
        }),
        companyId: companyId,
      };

      if (
        companyDetails?.contactNumber !== bodyData?.contactNumber &&
        user?.isPhoneVerified &&
        companyDetails?.organizationType === TypeOfOgranisation.INDIVIDUAL
      ) {
        setShow(true);
        setBody(newJsonBodyData as CompanyUpdateDetailsType);
      } else {
        if (updatedSignature?.fileName) {
          let newCompanyDetails = {
            ...newJsonBodyData.CompanyDetails,
            signature: updatedSignature,
          };
          newJsonBodyData = {
            ...newJsonBodyData,
            CompanyDetails: newCompanyDetails,
          };
        }
        if (newJsonBodyData && editableFeilds && editableFeilds?.length) {
          let newBodyData = filterEditableFields<CompanyDetailsType>(
            editableFeilds,
            newJsonBodyData?.CompanyDetails as CompanyDetailsType,
          ) as any;
          newJsonBodyData = {
            CompanyDetails: newBodyData,
            companyId: newJsonBodyData?.companyId,
          };
          if (!Object.keys(newBodyData)?.length) {
            return handleErrorCallback();
          }
        }

        updateCompanyDetails(newJsonBodyData as CompanyUpdateDetailsType);
      }
    });

    const onYes = (body?: CompanyUpdateDetailsType) => {
      if (body) {
        updateCompanyDetails(body);
      }
    };
    const handleSuccessCallback = useCallback(() => {
      if (isNameUpdated) {
        dispatch(loginUser());
      }
      if (setRefetch) {
        setRefetch(true);
      }
      if (setEdit) setEdit(false);
      if (next) next();
    }, [next, setRefetch, isNameUpdated, setEdit]);
    const handleErrorCallback = useCallback(() => {
      if (setEdit) setEdit(false);
    }, [setEdit]);
    useResponse({
      response: updateResponse,
      ShowErrorToast: true,
      ShowSuccessToast: true,
      handleSuccessCallback: handleSuccessCallback,
      handleErrorCallback: handleErrorCallback,
    });

    useEffect(() => {
      if (companyDetails) {
        setValue('email', companyDetails?.email);
        setValue('name', companyDetails?.name);
        setValue('businessIndustry', companyDetails?.businessIndustry);
        if (companyDetails?.website) {
          setValue('website', companyDetails.website);
        }
        setValue('logo', [companyDetails?.logo]);
        if (companyDetails?.signatureBasePath) {
          setValue('signature', [
            {
              publicUrl: BGTILE,
              fileName: '',
            },
          ]);
          setSignatureImage({
            publicUrl: BGTILE,
            fileName: companyDetails.signatureFileName ?? '',
            basePath: companyDetails.signatureBasePath,
          });
        }
        if (JSON.stringify(image) !== JSON.stringify(companyDetails?.logo)) {
          setImage(
            companyDetails?.logo && 'publicUrl' in companyDetails.logo
              ? companyDetails?.logo
              : null,
          );
        }
        setValue('contactNumber', companyDetails?.contactNumber);
        setValue('displayName', companyDetails?.displayName);
        setValue('description', companyDetails?.description);
        setValue('organizationType', companyDetails?.organizationType);
      }
    }, [companyDetails]);

    useEffect(() => {
      if (image) {
        setValue('logo', [image]);
      } else {
        setValue('logo', []);
      }
    }, [image]);
    useEffect(() => {
      if (signature) {
        setValue('signature', [signature]);
      } else {
        setValue('signature', []);
      }
    }, [signature]);

    const handleViewSignature = useCallback(async () => {
      setSigLoading(true);
      const getPreSingedUrl: any = await getS3AssetuploadURL({
        basePath: companyDetails?.signatureBasePath,
        fileName: companyDetails?.signatureFileName ?? '',
        operationType: OperationType.GET_OBJECT,
      });
      const preSingedUrl = getPreSingedUrl?.data;
      if (preSingedUrl && signature?.publicUrl !== preSingedUrl) {
        handleSetImagesSignature('signature', [
          {
            ...signature,
            publicUrl: preSingedUrl,
          },
        ] as ImageUpload[]);
      }
      setSigLoading(false);
    }, [companyDetails, signature]);

    const handleSetImages = useCallback(
      (name: string, content: ImageUpload[]) => {
        const item = content[0];
        setImage(item);
      },
      [],
    );

    const handleSetImagesSignature = useCallback(
      (name: string, content: ImageUpload[]) => {
        const item = content[0];
        setSignatureImage(item);
      },
      [],
    );
    return (
      <VendorOnboardingFormStep1
        handleSubmitHandler={handleSubmitHandler}
        setOrgType={(name: TypeOfOgranisation | undefined): void => {
          setValue('organizationType', name as string);
        }}
        editableFeilds={editableFeilds}
        is_submit={is_submit}
        companyDetails={companyDetails}
        register={register}
        sigLoading={sigLoading}
        errors={errors}
        disabled={IsFooterDisabled}
        setRefetch={setRefetch}
        setValue={setValue}
        isVendor={true}
        isOnlySignature={isOnlySignature}
        getValues={getValues}
        handleSetImages={handleSetImages}
        handleViewSignature={handleViewSignature}
        handleSetImagesSignature={handleSetImagesSignature}
        image={image}
        signature={signature}
        role={ROLES.vendor}
        schema={PROFILE_INFO_STEP_1}
      >
        {IsFooterDisabled ? (
          <></>
        ) : (
          <>
            <StepperFooter<ProfileIfoStepPageProps>
              is_submit={is_submit}
              type={buttonTypes.submit}
            />
            <ConfirmationModal
              open={show}
              onClose={() => setShow(false)}
              onYes={() => onYes(body)}
              title={PHONE_NUMBER_UPDATE_CONTENT.EDIT.title}
              content={PHONE_NUMBER_UPDATE_CONTENT.EDIT.content}
            />
          </>
        )}
      </VendorOnboardingFormStep1>
    );
  },
);

export default ProfileInfoStep1;
