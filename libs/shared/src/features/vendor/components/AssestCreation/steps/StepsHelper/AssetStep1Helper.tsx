'use client';

import { AssestTypes, LocationWithAddress, UploadCategory } from '@/types';
import { AssetCreateStepPageProps, buttonTypes } from '@/features/vendor/types';
import { Col, Form, Row } from '@/React-Bootstrap';
import { FilterSearchUrls, mappedInfoDescription } from 'constants/static';
import Select, { OptionsProps } from '@/elements/Select';
import {
  StatusValidator,
  createLabelsFromValues,
  hasValidationRules,
  removePreviewBeforeUploadCall,
} from 'lib/helper/functional';
import { useCallback, useEffect, useState } from 'react';
import {
  useCreateUpdateAssetStepOneMutation,
  useGetTaxSlabOptionsQuery,
} from '@/service/vendorApiServices/assestManagement';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { APPROVED_MODAL_MESSAGES } from '@/features/vendor/constants/static';
import AssetImageUpload from './AssetImageUpload';
import AutoCompleteAddress from 'elements/AutoCompleteAddress';
import { CREATE_ASSET_STEP_1 } from 'constants/vendor.validations';
import CategoryDropDown from './CategoryDropDown';
import ConfirmationModal from '@/components/ConfirmationModal';
import { CreateAssetStep1ApiRequest } from '@/features/vendor/types';
import Input from 'elements/Input';
import MultiTagInput from '@/components/MultiTagInput';
import { NUMBER } from '@/constants';
import StepperFooter from '@/components/StepperFooter';
import TextEditor from 'elements/TextEditor';
import { checkChangesAsset } from '@/features/vendor/constants';
import { useForm } from 'react-hook-form';
import { useGetOptionsDataQuery } from '@/service/tagsApi';
import useResponse from 'hooks/useResponse';
import { useSearchParams } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';

export default function AssetStep1Helper({
  next,
  cancle,
  assetId,
  setAssestId,
  assetDetails,
  typeOfAssest,
  setModalOpen,
  modalOpen,
  isAssetApproved,
}: AssetCreateStepPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [isDisabled, setIsDisabled] = useState<boolean>(false);
  const [locationError, setLocationError] = useState({});
  const {
    register,
    setValue,
    getValues,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_ASSET_STEP_1),
    shouldFocusError: true,
  });

  const serachParams = useSearchParams();
  const [createAssetStep1ApiRequest, response] =
    useCreateUpdateAssetStepOneMutation();
  const [listOfTags, setListOfTags] = useState<OptionsProps[]>();
  const [listOfSuggestionsTags, setListOfSuggestionsTags] =
    useState<OptionsProps[]>();
  const [taxSlabOptions, setTaxSlabOptions] = useState<OptionsProps[]>([]);
  const [debouncedInputValue, setDebouncedInputValue] = useState<string>('');
  const [searchText, setSearchText] = useState<string>('');
  useEffect(() => {
    if (taxSlabOptions.length) {
      const filteredItem = taxSlabOptions.find((item: OptionsProps) =>
        item.label.includes('18.00 %'),
      );
      setValue('taxSlabId', filteredItem?.value ?? '');
    }
  }, [taxSlabOptions]);
  const [filterArgs, setFilterArgs] = useState<{
    assetType?: string;
    search?: string;
  }>({ assetType: typeOfAssest });
  const { data: taxSlabData } = useGetTaxSlabOptionsQuery(
    {
      url: APIS_ENDPOINTS.vendorApiEndpoints.taxSlabs,
    },
    {
      skip: taxSlabOptions?.length ? true : false,
    },
  );

  const { data: tagsData } = useGetOptionsDataQuery({
    url: FilterSearchUrls.TAGS,
    ...filterArgs,
  });

  useEffect(() => {
    if (taxSlabData) {
      setTaxSlabOptions(taxSlabData);
    }
  }, [taxSlabData]);

  useEffect(() => {
    if (tagsData && !listOfTags) {
      setListOfTags(tagsData);
      setListOfSuggestionsTags(tagsData);
    }
    if (searchText) {
      setListOfSuggestionsTags(tagsData);
    }
  }, [tagsData, searchText]);

  const OnSubmitHandler = handleSubmit(
    (bodyData: CreateAssetStep1ApiRequest) => {
      assetId = serachParams.get('assetId');
      if (bodyData.images) {
        const updatedImages = [...bodyData.images].map((item) => {
          const updateItem = { ...item };
          return removePreviewBeforeUploadCall(updateItem);
        });
        bodyData = { ...bodyData, images: updatedImages };
      }
      if (assetId && assetDetails?.categoryId) {
        const changesOnData = checkChangesAsset(
          assetDetails as CreateAssetStep1ApiRequest,
          bodyData,
        );
        if (JSON.stringify(changesOnData) !== '{}') {
          const approved = isAssetApproved();
          if (assetDetails && assetDetails?.isApproved && approved) {
            return;
          }
          createAssetStep1ApiRequest({
            ...(changesOnData as CreateAssetStep1ApiRequest),
            url:
              typeOfAssest === AssestTypes.EXPERIENCE
                ? `${APIS_ENDPOINTS.vendorApiEndpoints.createExperienceStep1}/${assetDetails.id}`
                : typeOfAssest === AssestTypes.PRODUCT
                  ? APIS_ENDPOINTS.vendorApiEndpoints.createProductStep1
                  : `${APIS_ENDPOINTS.vendorApiEndpoints.createTrainignStep1}/${assetDetails.id}`,
            methodType: 'PATCH',
          });
        } else if (setAssestId && next) {
          setAssestId(assetId);
          next();
        }
      } else {
        const { locationname, addressdetails, ...newBodyData } = bodyData;
        createAssetStep1ApiRequest({
          ...newBodyData,
          url:
            typeOfAssest === AssestTypes.EXPERIENCE
              ? APIS_ENDPOINTS.vendorApiEndpoints.createExperienceStep1
              : typeOfAssest === AssestTypes.PRODUCT
                ? APIS_ENDPOINTS.vendorApiEndpoints.createProductStep1
                : APIS_ENDPOINTS.vendorApiEndpoints.createTrainignStep1,
          methodType: 'POST',
        });
      }
    },
  );

  useEffect(() => {
    if (assetDetails?.name) {
      setValue('name', assetDetails?.name);
      setValue('shortDescription', assetDetails?.shortDescription);
      setValue('description', assetDetails?.description);
      setValue('categoryId', assetDetails?.categoryId);
      setValue('tags', assetDetails?.tags);
      setValue('bookingPrice', assetDetails?.bookingPrice);
      setValue('quantity', assetDetails?.quantity);
      setValue('taxSlabId', assetDetails?.taxSlabId);
      if (assetDetails?.primaryLocation) {
        setValue('primaryLocation', assetDetails.primaryLocation);
        setValue('addressdetails' as any, assetDetails.primaryLocation.address);
        setValue('locationname' as any, assetDetails?.primaryLocation?.name);
      }
    }
  }, [assetDetails]);

  useEffect(() => {
    if (StatusValidator(assetDetails?.status)) {
      setIsDisabled(false);
    } else if (assetDetails) {
      setIsDisabled(true);
    }
  }, [assetDetails]);
  const { data, isLoading } = useResponse({ response, ShowErrorToast: true });
  useEffect(() => {
    if (data && setAssestId && next) {
      const slug = data?.slug;
      if (slug) {
        setAssestId(slug);
      } else {
        const slug = serachParams.get('assetId');
        if (slug) {
          setAssestId(slug);
        }
      }
      next();
    }
  }, [data]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedInputValue(searchText);
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [searchText, 500]);

  const handleSearch = useCallback(
    (tag: string) => {
      if (!tag) {
        setListOfSuggestionsTags(listOfTags);
      }
      if (tag.length >= 3) {
        setSearchText(tag);
      }
    },
    [typeOfAssest, listOfTags],
  );

  useEffect(() => {
    if (debouncedInputValue) {
      setFilterArgs({ assetType: typeOfAssest, search: debouncedInputValue });
    }
  }, [debouncedInputValue]);

  const handlePrimaryLocation = useCallback((value: LocationWithAddress) => {
    const preValue = getValues('primaryLocation');
    const updatedItem = { ...preValue };
    if (value?.hasOwnProperty('name')) {
      updatedItem.name = value.name;
      setValue('locationname' as any, value.name);
    }
    if (value?.hasOwnProperty('address')) {
      updatedItem.address = value.address;
      setValue('addressdetails' as any, value.address);
    }
    if (value?.hasOwnProperty('lat')) {
      updatedItem.lat = value.lat;
    }
    if (value?.hasOwnProperty('long')) {
      updatedItem.long = value.long;
    }
    if (value?.hasOwnProperty('city')) {
      updatedItem.city = value.city;
    }
    if (value?.hasOwnProperty('state')) {
      updatedItem.state = value.state;
    }
    setValue('primaryLocation', updatedItem);
    if (value?.hasOwnProperty('name')) {
      trigger('primaryLocation.name');
    } else {
      trigger('primaryLocation');
    }
  }, []);

  useEffect(() => {
    if (errors.primaryLocation?.name?.message) {
      setLocationError({
        locationname: { message: errors.primaryLocation?.name?.message },
      });
    } else if (errors.primaryLocation) {
      setLocationError({
        addressdetails: { message: 'Invalid Address' },
      });
    } else {
      setLocationError({});
    }
  }, [errors.primaryLocation, errors?.primaryLocation?.name?.message]);

  const handleDescriptionChange = useCallback(
    async (_: string, content: string) => {
      setValue('description', content);
      trigger('description');
    },
    [],
  );

  const handleImageChange = useCallback((_: string, content: any) => {
    setValue('images', content);
    trigger('images');
  }, []);

  return (
    <Form className="form-card" onSubmit={OnSubmitHandler}>
      <div className="inner-title">Basic Information</div>
      <Row>
        <Col md={4}>
          <Input
            label={`${typeOfAssest} Name`}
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
            required={hasValidationRules('name', CREATE_ASSET_STEP_1)}
          />
        </Col>
        <Col md={8}>
          <AssetImageUpload
            isForcedJpeg={true}
            errors={errors}
            getValues={getValues}
            setImageData={handleImageChange}
            isViewOnly={isDisabled}
            name="images"
            required={hasValidationRules('images', CREATE_ASSET_STEP_1)}
            imageList={assetDetails?.images}
            UploadCategory={UploadCategory.ASSET_IMAGE}
          />
        </Col>
        <Col md={4}>
          <CategoryDropDown
            disabled={isDisabled}
            register={register}
            errors={errors}
            typeOfAsset={typeOfAssest}
            schema={CREATE_ASSET_STEP_1}
          />
        </Col>
        <Col md={8}>
          <MultiTagInput
            maxCharLength={30}
            name="tags"
            register={register}
            errors={errors}
            disabled={isDisabled}
            setValue={setValue}
            onInput={(e: string) => handleSearch(e)}
            required={hasValidationRules('tags', CREATE_ASSET_STEP_1)}
            suggestions={listOfSuggestionsTags ?? []}
            label="Tags"
            placeholder={'Add upto 5 tags'}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.TAGS.replace(
              'asset',
              typeOfAssest,
            )}
            defaultTags={createLabelsFromValues(assetDetails?.tags ?? [])}
            allowNew={true}
            maxLength={5}
          />
        </Col>
        <Col md={12}>
          <Input
            label="Short description"
            name="shortDescription"
            placeholder="Short Description"
            type="text"
            register={register}
            errors={errors}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.SHORT_DESCRIPTION.replace(
              'asset',
              typeOfAssest,
            )}
            disabled={isDisabled}
            required={hasValidationRules(
              'shortDescription',
              CREATE_ASSET_STEP_1,
            )}
          />
        </Col>
        <Col md={12}>
          <TextEditor
            handleContentChange={handleDescriptionChange}
            label="Description"
            defaultValue={assetDetails?.description}
            name="description"
            errors={errors}
            externalError={errors?.description?.message}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.DESCRIPTION.replace(
              'asset',
              typeOfAssest,
            )}
            disabled={isDisabled}
            required={hasValidationRules('description', CREATE_ASSET_STEP_1)}
          />
        </Col>
      </Row>

      <div className="divider" />
      <div className="inner-title">Additonal Information</div>
      <Row>
        <Col md={12}>
          <Row>
            <AutoCompleteAddress
              register={register}
              setValue={(_: string, value: any) => {
                handlePrimaryLocation(value);
              }}
              label="Location address (select or manually add)"
              name="primaryLocation"
              placeholder="Location address"
              type="text"
              errors={locationError}
              hoverTitleName={mappedInfoDescription.ASSET_CREATION_INFO.HOME.PRIMARY_LOCATION_NAME.replace(
                'asset',
                typeOfAssest,
              )}
              hoverTitleAddress={mappedInfoDescription.ASSET_CREATION_INFO.HOME.PRIMARY_LOCATION_ADDRESS.replace(
                'asset',
                typeOfAssest,
              )}
              md={8}
              disabled={isDisabled}
              item={assetDetails?.primaryLocation}
              required={true}
              defaultLocationName="locationname"
              defaultAddressName="addressdetails"
            />
          </Row>
        </Col>
        <Col md={4}>
          <Input
            label="Regular Booking Price"
            name="bookingPrice"
            placeholder="Booking Price In rupees"
            type="number"
            min={0}
            max={NUMBER.TEN_MILLION}
            register={register}
            errors={errors}
            hoverTitle={
              mappedInfoDescription.ASSET_CREATION_INFO.HOME.BOOKING_PRICE
            }
            disabled={isDisabled}
            required={hasValidationRules('bookingPrice', CREATE_ASSET_STEP_1)}
          />
        </Col>
        <Col md={4}>
          <Input
            label="Quantity"
            name="quantity"
            placeholder="Quantity"
            type="number"
            register={register}
            errors={errors}
            required={hasValidationRules('quantity', CREATE_ASSET_STEP_1)}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.QUANTITY}
            disabled={isDisabled}
          />
        </Col>
        <Col md={4}>
          <Select
            label="Select a Tax Slab"
            name="taxSlabId"
            register={register}
            errors={errors}
            defaultValue={''}
            disabledOption={''}
            options={[
              { label: 'Select Tax Slab', value: '' },
              ...taxSlabOptions,
            ]}
            required={hasValidationRules('taxSlabId', CREATE_ASSET_STEP_1)}
            hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.TAX_SLAB}
            disabled={isDisabled}
          />
        </Col>
      </Row>
      <StepperFooter<AssetCreateStepPageProps>
        typeOfAssest={typeOfAssest}
        isUpdate={!!assetDetails?.id}
        disabled={isLoading}
        type={buttonTypes.submit}
        cancle={cancle}
      />
      <ConfirmationModal
        title={APPROVED_MODAL_MESSAGES.title}
        content={APPROVED_MODAL_MESSAGES.content}
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
        }}
        onYes={() => {
          // setModalOpen(false);
          OnSubmitHandler();
        }}
        onNoClick={() => {
          setModalOpen(false);
        }}
      />
    </Form>
  );
}
