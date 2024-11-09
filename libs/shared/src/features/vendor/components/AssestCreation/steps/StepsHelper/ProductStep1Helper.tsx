'use client';

import { APIS_ENDPOINTS, mappedInfoDescription } from '@/constants';
import {
  AssetCreateStepPageProps,
  ProductCreateStepPageProps,
  buttonTypes,
} from '@/features/vendor/types';
import { Col, Form, Row } from '@/React-Bootstrap';
import {
  GetFormatedDate,
  StatusValidator,
  hasValidationRules,
  removePreviewBeforeUploadCall,
} from 'lib/helper/functional';
import Select, { OptionsProps } from '@/elements/Select';
import {
  useCreateUpdateProductStepOneMutation,
  useGetTaxSlabOptionsQuery,
} from '@/service/vendorApiServices/assestManagement';
import { useEffect, useState } from 'react';

import AssetImageUpload from './AssetImageUpload';
import { CREATE_PRODUCT_STEP_1 } from 'constants/vendor.validations';
import CategoryDropDown from './CategoryDropDown';
import { CreateProductStep1Request } from '@/features/vendor/types';
import Input from 'elements/Input';
import MultiSelect from '@/elements/MultiSelect';
import MultipleServiceLocation from '@/features/vendor/components/MultipleServiceLocations';
import StepperFooter from '@/components/StepperFooter';
import TextEditor from 'elements/TextEditor';
import { UploadCategory } from '@/types';
import { checkChangesProduct } from '@/features/vendor/constants';
import moment from 'moment';
import { showToast } from '@/toast';
import { tagsDummyData } from 'constants/dummyData';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';

export default function ProductStep1Helper({
  next,
  cancle,
  setAssestId,
  assetDetails,
  typeOfAssest,
}: ProductCreateStepPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const {
    register,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_PRODUCT_STEP_1),
    shouldFocusError: true,
  });
  const [taxSlabOptions, setTaxSlabOptions] = useState<OptionsProps[]>([]);

  const { data: taxSlabData } = useGetTaxSlabOptionsQuery(
    {
      url: APIS_ENDPOINTS.vendorApiEndpoints.taxSlabs,
    },
    {
      skip: taxSlabOptions?.length ? true : false,
    },
  );

  useEffect(() => {
    if (taxSlabData) {
      setTaxSlabOptions(taxSlabData);
    }
  }, [taxSlabData]);
  const [isDisabled, setIsDisabled] = useState<boolean>(false);
  const [tagsPlaceholderChanged, setTagsPlaceholderChanged] = useState(false);
  const [tagsPlaceholder, setTagsPlaceholder] = useState<string>();
  const [createProductStep1ApiRequest, response] =
    useCreateUpdateProductStepOneMutation();

  const serachParams = useSearchParams();
  const onSubmitHandler = handleSubmit(
    (bodyData: CreateProductStep1Request) => {
      
      if (bodyData.images) {
        const updatedImages = [...bodyData.images].map((item) => {
          const updateItem = { ...item };
          return removePreviewBeforeUploadCall(updateItem);
        });
        bodyData = { ...bodyData, images: updatedImages };
      }
      if(bodyData.locations == undefined){
        bodyData.locations = [];
      }
      const slug = serachParams.get('assetId');
      if (slug && assetDetails?.name) {
        const changes = checkChangesProduct(
          assetDetails as CreateProductStep1Request,
          bodyData,
        );
        if (JSON.stringify(changes) !== '{}') {
          if (changes.startDate && !changes.endDate) {
            changes.endDate = bodyData.endDate;
          }
          if (changes.endDate && !changes.startDate) {
            changes.startDate = bodyData.startDate;
          }
          createProductStep1ApiRequest({
            ...(changes as CreateProductStep1Request),
            url: `${APIS_ENDPOINTS.vendorApiEndpoints.createProductStep1}/${assetDetails?.id}`,
            methodType: 'PATCH',
          });
        } else if (setAssestId && next) {
          setAssestId(slug);
          next();
        }
      } else {
        createProductStep1ApiRequest({
          ...bodyData,
          url: `${APIS_ENDPOINTS.vendorApiEndpoints.createProductStep1}`,
          methodType: 'POST',
        });
      }
    },
  );
  useEffect(() => {
    if (tagsPlaceholderChanged) {
      const placeholder = getValues('tags');
      setTagsPlaceholder(placeholder?.join(', '));
      setTagsPlaceholderChanged(false);
    }
  }, [tagsPlaceholderChanged]);
  useEffect(() => {
    if (StatusValidator(assetDetails?.status)) {
      setIsDisabled(false);
    } else if (assetDetails) {
      setIsDisabled(true);
    }
  }, [assetDetails]);

  useEffect(() => {
    if (assetDetails?.name) {
      setValue('name', assetDetails?.name);
      setValue('shortDescription', assetDetails?.shortDescription);
      setValue('description', assetDetails?.description);
      setValue('categoryId', assetDetails?.categoryId);
      setValue('taxSlabId', assetDetails?.taxSlabId);
      setValue('tags', assetDetails?.tags);
      setTagsPlaceholder(assetDetails?.tags.join(', '));
      setValue('basePrice', assetDetails?.basePrice);
      setValue('actualPrice', assetDetails?.actualPrice);
      // setValue('minDays', assetDetails?.minDays ?? 0);
      // setValue('maxDays', assetDetails?.maxDays ?? 0);
      // setValue('turnAround', assetDetails?.turnAround ?? 0);
      // setValue(
      //   'endDate',
      //   GetFormatedDate(assetDetails?.endDate.toString(), true) as Date,
      // );
      // setValue(
      //   'startDate',
      //   GetFormatedDate(assetDetails?.startDate.toString(), true) as Date,
      // );
      // if (
      //   assetDetails?.serviceLocations &&
      //   assetDetails.serviceLocations.length > 0 &&
      //   assetDetails.serviceLocations[0].id
      // ) {
      //   const allLocation = assetDetails?.serviceLocations
      //     .filter((ele) => ele.id) // Filter out elements with no 'id'
      //     .map((ele) => ele.id);
      //   setValue('locations', allLocation as string[]);
      // }
    }
  }, [assetDetails]);

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
      }
    }
    if (response.isSuccess && setAssestId && next) {
      if (response.data?.data?.slug) {
        setAssestId(response.data.data.slug);
      } else {
        const slug = serachParams.get('assetId');
        if (slug) {
          setAssestId(slug);
        }
      }
      next();
    }
  }, [response]);

  return (
    <Form className="form-card" onSubmit={onSubmitHandler}>
      <div className="inner-title">Basic Information</div>
      <Row>
        <Col md={4}>
          <Input
            label="Name"
            name="name"
            placeholder="Name"
            type="text"
            register={register}
            errors={errors}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.NAME.replace(
              'asset',
              typeOfAssest,
            )}
            disabled={isDisabled}
            required={hasValidationRules('name', CREATE_PRODUCT_STEP_1)}
          />
        </Col>
        <Col md={8}>
          <Input
            label="Short description"
            name="shortDescription"
            placeholder="Short Description"
            type="text"
            register={register}
            errors={errors}
            required={hasValidationRules(
              'shortDescription',
              CREATE_PRODUCT_STEP_1,
            )}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.SHORT_DESCRIPTION.replace(
              'asset',
              typeOfAssest,
            )}
            disabled={isDisabled}
          />
        </Col>
        <Col md={12}>
          <AssetImageUpload
            errors={errors}
            isForcedJpeg={true}
            getValues={getValues}
            setImageData={setValue}
            isViewOnly={isDisabled}
            name="images"
            required={hasValidationRules('images', CREATE_PRODUCT_STEP_1)}
            imageList={assetDetails?.images}
            UploadCategory={UploadCategory.ASSET_IMAGE}
          />
        </Col>
        <Col md={12}>
          <TextEditor
            handleContentChange={setValue}
            label="Description"
            defaultValue={assetDetails?.description}
            name="description"
            disabled={isDisabled}
            errors={errors}
            required={hasValidationRules('description', CREATE_PRODUCT_STEP_1)}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.DESCRIPTION.replace(
              'asset',
              typeOfAssest,
            )}
          />
        </Col>
      </Row>

      <div className="divider" />
      <div className="inner-title">Meta Information</div>
      <Row>
        <Col md={6}>
          <CategoryDropDown
            disabled={isDisabled}
            register={register}
            errors={errors}
            typeOfAsset={typeOfAssest}
            schema={CREATE_PRODUCT_STEP_1}
          />
        </Col>

        <Col md={6}>
          <MultiSelect
            label="Tags"
            name="tags"
            placeholder={
              tagsPlaceholder && tagsPlaceholder?.length
                ? tagsPlaceholder
                : 'Add tags'
            }
            register={register}
            getValues={getValues}
            errors={errors}
            options={tagsDummyData}
            disabled={isDisabled}
            placeholderChanged={setTagsPlaceholderChanged}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.TAGS.replace(
              'asset',
              typeOfAssest,
            )}
            required={hasValidationRules('tags', CREATE_PRODUCT_STEP_1)}
          />
        </Col>
      </Row>

      <div className="divider" />
      <div className="inner-title">Booking Information</div>
      <Row>
        <Col md={4}>
          <Input
            label="Base Price"
            name="basePrice"
            placeholder="Base Price In rupees"
            type="number"
            register={register}
            errors={errors}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.BASE_PRICE.replace(
              'asset',
              typeOfAssest,
            )}
            disabled={isDisabled}
            required={hasValidationRules('basePrice', CREATE_PRODUCT_STEP_1)}
          />
        </Col>
        <Col md={4}>
          <Input
            label="Actual Price"
            name="actualPrice"
            placeholder="Actual Price In rupees"
            type="number"
            register={register}
            errors={errors}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.ACTUAL_PRICE.replace(
              'asset',
              typeOfAssest,
            )}
            disabled={isDisabled}
            required={hasValidationRules('actualPrice', CREATE_PRODUCT_STEP_1)}
          />
        </Col>
        {/* <Col md={4}>
          <Input
            label="Min Days"
            name="minDays"
            placeholder="Min Days"
            type="number"
            register={register}
            errors={errors}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.MIN_DAYS.replace(
              'asset',
              typeOfAssest,
            )}
            disabled={isDisabled}
            required={hasValidationRules('minDays', CREATE_PRODUCT_STEP_1)}
          />
        </Col> */}
        {/* <Col md={4}>
          <Input
            label="Max Days"
            name="maxDays"
            placeholder="Max Days"
            type="number"
            required={hasValidationRules('maxDays', CREATE_PRODUCT_STEP_1)}
            register={register}
            errors={errors}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.MAX_DAYS.replace(
              'asset',
              typeOfAssest,
            )}
            disabled={isDisabled}
          />
        </Col> */}
        {/* <Col md={4}>
          <Input
            label="Turn Around Time"
            name="turnAround"
            placeholder="Please Enter Around Time"
            type="number"
            register={register}
            errors={errors}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.TURN_AROUND_TIME.replace(
              'asset',
              typeOfAssest,
            )}
            disabled={isDisabled}
            required={hasValidationRules('turnAround', CREATE_PRODUCT_STEP_1)}
          />
        </Col> */}
        {/* <Col md={4}>
          <Input
            label="Start Date"
            name="startDate"
            placeholder="DD-MM-YYYY"
            type="Date"
            defaultValue={assetDetails?.startDate}
            register={register}
            errors={errors}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.START_DATE.replace(
              'asset',
              typeOfAssest,
            )}
            disabled={isDisabled}
            required={hasValidationRules('startDate', CREATE_PRODUCT_STEP_1)}
          />
        </Col>
        <Col md={4}>
          <Input
            label="End Date"
            name="endDate"
            placeholder="DD-MM-YYYY"
            type="Date"
            defaultValue={assetDetails?.endDate}
            register={register}
            errors={errors}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.END_DATE.replace(
              'asset',
              typeOfAssest,
            )}
            disabled={isDisabled}
            required={hasValidationRules('endDate', CREATE_PRODUCT_STEP_1)}
          />
        </Col> */}

        {/* <Col md={8}>
          <MultipleServiceLocation
            assetDetails={assetDetails}
            typeOfAssest={typeOfAssest}
            isDisabled={isDisabled}
            getValues={getValues}
            register={register}
            errors={errors}
          />
        </Col> */}
        <Col md={4}>
          <Select
            label="Select a Tax Slab"
            name="taxSlabId"
            register={register}
            errors={errors}
            disabledOption={''}
            defaultValue={''}
            options={[
              { label: 'Select Tax Slab', value: '' },
              ...taxSlabOptions,
            ]}
            required={hasValidationRules('taxSlabId', CREATE_PRODUCT_STEP_1)}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.TAX_SLAB.replace(
              'asset',
              typeOfAssest,
            )}
            disabled={isDisabled}
          />
        </Col>
      </Row>
      <StepperFooter<AssetCreateStepPageProps>
        typeOfAssest={typeOfAssest}
        type={buttonTypes.submit}
        cancle={cancle}
      />
    </Form>
  );
}
