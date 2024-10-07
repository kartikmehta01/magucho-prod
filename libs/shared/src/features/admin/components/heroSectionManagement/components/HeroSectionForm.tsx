'use client';

import { Col, Form } from '@/React-Bootstrap';
import {
  HeroSectionItem,
  HeroSectionItemBody,
  HeroSectionItemFileType,
} from '@/features/admin/types';
import { ImageUpload, UploadCategory } from '@/types';
import {
  useCreateHeroSectionsRequestMutation,
  useUpdateHeroSectionMutation,
} from '@/service/adminApiServices/heroSectionManagement';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import Button from 'react-bootstrap/Button';
import { ButtonTexts } from 'constants/static';
import Checkbox from '@/elements/CheckBox';
import { HERO_SECTION_VALIDATION } from 'constants/validations';
import Icon from '@/components/Icon';
import Input from '@/elements/Input';
import Link from 'next/link';
import { Row } from '@/React-Bootstrap';
import TextArea from '@/elements/TextArea';
import UploadImages from '@/components/UploadImages';
import { getNestedChangedFields } from '@/features/BankingDetails/constants/functional';
import { hasValidationRules } from 'lib/helper/functional';
import { showToast } from '@/toast';
import { useCallback } from 'react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

type HeroSectionFormProps = {
  item?: HeroSectionItem | null;
};

function HeroSectionForm({ item }: HeroSectionFormProps) {
  const [updateHeroSection, responseForUpdate] = useUpdateHeroSectionMutation();
  const [createHeroSection, responseForCreate] =
    useCreateHeroSectionsRequestMutation();
  const [newHeroSection, setNewHeroSection] =
    useState<HeroSectionItemBody | null>();
  const router = useRouter();
  const goBack = useCallback(() => {
    router.push(ADMIN_ENDPOINTS.HERO_SECTION.HOME);
  }, [router]);
  useEffect(() => {
    if (item) {
      setNewHeroSection(item);
    }
  }, [item]);

  const {
    register,
    setValue,
    getValues,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(HERO_SECTION_VALIDATION),
    shouldFocusError: true,
  });
  const filterImageKeys = useCallback((item: HeroSectionItemFileType) => {
    return {
      publicUrl: item?.publicUrl,
      basePath: item?.basePath,
      fileName: item?.fileName,
      alt: item?.alt,
    };
  }, []);
  const onSubmitHandler = handleSubmit((bodyData) => {
    const newBodyData = {
      ...bodyData,
      leftImage: bodyData?.leftImage?.length
        ? filterImageKeys(bodyData?.leftImage[0] as HeroSectionItemFileType)
        : ({} as HeroSectionItemFileType),
      rightImage: bodyData?.rightImage?.length
        ? filterImageKeys(bodyData?.rightImage[0] as HeroSectionItemFileType)
        : ({} as HeroSectionItemFileType),
    };
    if (item?.id) {
      let changedData = getNestedChangedFields(item, newBodyData);
      const leftImageChanges = getNestedChangedFields(
        item.leftImage,
        newBodyData.leftImage,
      );
      const rightImageChanges = getNestedChangedFields(
        item.rightImage,
        newBodyData.rightImage,
      );
      if (Object.keys(rightImageChanges).length === 0) {
        delete changedData.rightImage;
      }
      if (Object.keys(leftImageChanges).length === 0) {
        delete changedData.leftImage;
      }
      if (Object.keys(changedData)?.length) {
        updateHeroSection({
          id: item?.id,
          ...changedData,
        } as HeroSectionItemBody);
      } else {
        showToast('Nothing has been changed', 'success');
        goBack();
      }
    } else {
      createHeroSection({ body: newBodyData as HeroSectionItemBody });
    }
  });
  const handleClear = useCallback(() => {
    reset({});
    setValue('title', '');
    setValue('shortDescription', '');
    setValue('leftImage', []);
    setValue('rightImage', []);
    setValue('buttonText', '');
    setValue('buttonLink', '');
    setValue('isActive', false);
    setLeftImage(null);
    setRightImage(null);
  }, [setValue, reset]);
  const handleClose = () => {
    setNewHeroSection(null);
    handleClear();
  };
  useEffect(() => {
    if (newHeroSection?.id) {
      setValue('title', newHeroSection.title);
      setValue('shortDescription', newHeroSection.shortDescription);
      if (newHeroSection?.leftImage) {
        setValue('leftImage', [
          newHeroSection?.leftImage as HeroSectionItemFileType,
        ]);
        setLeftImage(newHeroSection?.leftImage as HeroSectionItemFileType);
      }
      if (newHeroSection?.rightImage) {
        setValue('rightImage', [
          newHeroSection?.rightImage as HeroSectionItemFileType,
        ]);
        setRightImage(newHeroSection?.rightImage as HeroSectionItemFileType);
      }
      setValue('buttonText', newHeroSection.buttonText);
      setValue('buttonLink', newHeroSection.buttonLink);
      setValue('isActive', newHeroSection?.isActive);
    } else {
      handleClear();
    }
  }, [newHeroSection]);
  const handleSuccessCallback = useCallback(
    (isClear: boolean = true) => {
      if (isClear) {
        handleClose();
      }
      goBack();
    },
    [router],
  );
  const [leftImage, setLeftImage] = useState<HeroSectionItemFileType | null>(
    null,
  );
  const [rightImage, setRightImage] = useState<HeroSectionItemFileType | null>(
    null,
  );
  const handleSetLeftImages = useCallback(
    (name: string, content: HeroSectionItemFileType[]) => {
      const item = content[0];
      setLeftImage(item);
    },
    [],
  );
  useEffect(() => {
    if (leftImage) {
      setValue('leftImage', [leftImage]);
    } else {
      setValue('leftImage', []);
    }
  }, [leftImage]);

  useEffect(() => {
    if (rightImage) {
      setValue('rightImage', [rightImage]);
    } else {
      setValue('rightImage', []);
    }
  }, [rightImage]);

  const handleSetRightImages = useCallback(
    (name: string, content: HeroSectionItemFileType[]) => {
      const item = content[0];
      setRightImage(item);
    },
    [],
  );

  const { isLoading: isLoadingCreate } = useResponse({
    response: responseForCreate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  const { isLoading: isLoadingUpdate } = useResponse({
    response: responseForUpdate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => handleSuccessCallback(false),
  });

  return (
    <Form className="form-card" onSubmit={onSubmitHandler}>
      <div className="inner-title">
        <Link className="m-2" href={ADMIN_ENDPOINTS.HERO_SECTION.HOME}>
          <Icon name="keyboard_backspace" width={18} height={18} />
        </Link>
        {item ? 'Update' : 'Create'} Hero Section
      </div>

      <Input
        label="Title"
        name="title"
        placeholder="Enter Title"
        type="text"
        register={register}
        errors={errors}
        required={hasValidationRules('title', HERO_SECTION_VALIDATION)}
      />
      <TextArea
        row={6}
        label="Short Description"
        name="shortDescription"
        placeholder="Enter Short Description"
        type="text"
        register={register}
        errors={errors}
        required={hasValidationRules(
          'shortDescription',
          HERO_SECTION_VALIDATION,
        )}
      />

      <Input
        label="Button Text"
        name="buttonText"
        placeholder="Enter Button Text"
        type="text"
        register={register}
        errors={errors}
        required={hasValidationRules('buttonText', HERO_SECTION_VALIDATION)}
      />
      <Input
        label={'Button Link'}
        name="buttonLink"
        placeholder="Enter Button Link"
        type="text"
        register={register}
        errors={errors}
        required={hasValidationRules('buttonLink', HERO_SECTION_VALIDATION)}
      />
      <Row>
        <Col md={6}>
          <UploadImages
            isLogo={false}
            errors={errors}
            getValues={getValues}
            setImageData={handleSetLeftImages}
            name="leftImage"
            multiple={false}
            aspectRatio={4 / 4}
            isViewOnly={false}
            is_Title={false}
            deleteClass={'hero-section-delete'}
            extraClass={'hero-section-image'}
            title={`Banner Image`}
            item={leftImage ? ([leftImage] as ImageUpload[]) : []}
            required={hasValidationRules('leftImage', HERO_SECTION_VALIDATION)}
            hideIsPrimary={true}
            UploadCategory={UploadCategory.HERO_SECTION_IMAGE}
          />
        </Col>
        <Col md={6}>
          <UploadImages
            isLogo={false}
            errors={errors}
            getValues={getValues}
            setImageData={handleSetRightImages}
            name="rightImage"
            multiple={false}
            isViewOnly={false}
            aspectRatio={16 / 9}
            deleteClass={'hero-section-delete'}
            is_Title={false}
            title={`Banner Background Image`}
            extraClass={'hero-section-image'}
            item={rightImage ? ([rightImage] as ImageUpload[]) : []}
            required={hasValidationRules('rightImage', HERO_SECTION_VALIDATION)}
            hideIsPrimary={true}
            UploadCategory={UploadCategory.HERO_SECTION_IMAGE}
          />
        </Col>
      </Row>
      <Checkbox
        label={'Is Active'}
        name="isActive"
        register={register}
        errors={errors}
        className="mt-5"
      />
      <Button
        variant="primary"
        className="modal-btn mb-2"
        style={{ float: 'right' }}
        type="submit"
        disabled={isLoadingUpdate || isLoadingCreate}
      >
        {isLoadingUpdate || isLoadingCreate
          ? item
            ? ButtonTexts.UPDATING
            : ButtonTexts.SAVING
          : item
            ? ButtonTexts.UPDATE
            : ButtonTexts.SAVE}
      </Button>
    </Form>
  );
}

export default HeroSectionForm;
