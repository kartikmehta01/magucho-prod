'use client';

import { AssestTypes, LocationWithAddress, UploadCategory } from '@/types';
import { AssetCreateStepPageProps, buttonTypes } from '@/features/vendor/types';
import { Col, Form, Row, Modal, Button } from '@/React-Bootstrap';
import { FilterSearchUrls, mappedInfoDescription } from 'constants/static';
import Select, { OptionsProps } from '@/elements/Select';
import {
  StatusValidator,
  createLabelsFromValues,
  hasValidationRules,
  removePreviewBeforeUploadCall,
} from 'lib/helper/functional';
import { useCallback, useEffect, useState, useRef } from 'react';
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
import Icon from '@/components/Icon';
import dynamic from 'next/dynamic';
import Script from 'next/script';
import GoogleAddress from 'elements/GoogleAddress';

// Define the libraries type for Google Maps
const libraries: ("places" | "geometry" | "drawing" | "visualization")[] = ["places", "geometry"];

// Map container style
const mapContainerStyle = {
  width: '100%',
  height: '400px',
};

// Default center for India
const DEFAULT_CENTER = {
  lat: 20.5937,
  lng: 78.9629
};

// Load Google Maps dynamically to avoid SSR issues
const GoogleMap = dynamic(() => 
  import('./GoogleMap').then(mod => mod.default), { 
    ssr: false,
    loading: () => (
      <div className="text-center p-4">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">Loading map...</p>
      </div>
    )
  }
);

// Define API Key - ensure it's properly formatted with billing enabled
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'AIzaSyD4YHs4GGV3cDEvys9147C4FiO2bRv7In8';

// Interactive Map Component using Google Maps
const InteractiveMap = ({ 
  initialLat, 
  initialLng, 
  onLocationChange 
}: { 
  initialLat: string, 
  initialLng: string, 
  onLocationChange: (lat: string, lng: string) => void 
}) => {
  // Convert string coordinates to numbers, or use default values
  const position = {
    lat: parseFloat(initialLat || "0") || DEFAULT_CENTER.lat,
    lng: parseFloat(initialLng || "0") || DEFAULT_CENTER.lng
  };

  // Force position to be within a valid range
  if (position.lat < -90 || position.lat > 90) {
    position.lat = DEFAULT_CENTER.lat;
  }
  if (position.lng < -180 || position.lng > 180) {
    position.lng = DEFAULT_CENTER.lng;
  }

  console.log("Map position:", position);

  return (
    <div>
      <GoogleMap 
        position={position} 
        onPositionChange={(pos) => {
          onLocationChange(pos.lat.toString(), pos.lng.toString());
        }}
        apiKey={GOOGLE_MAPS_API_KEY}
      />
    </div>
  );
};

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
  const [showMapModal, setShowMapModal] = useState<boolean>(false);
  const [locationCoords, setLocationCoords] = useState<{ lat?: string, long?: string } | null>(null);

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

  const handleShowMapClick = () => {
    const locationValue = getValues('primaryLocation');
    
    // Check if we have coordinates in the location value
    if (locationValue?.lat && locationValue?.long) {
      setLocationCoords({
        lat: String(locationValue.lat),
        long: String(locationValue.long)
      });
      setShowMapModal(true);
    } 
    // If we have an address but no coordinates, try to geocode it
    else if (locationValue?.address) {
      if (window.google && window.google.maps) {
        const geocoder = new window.google.maps.Geocoder();
        geocoder.geocode({ address: locationValue.address }, 
          (results: any, status: any) => {
            if (status === 'OK' && results && results.length > 0) {
              const location = results[0].geometry.location;
              setLocationCoords({
                lat: String(location.lat()),
                long: String(location.lng())
              });
              setShowMapModal(true);
            } else {
              // If geocoding fails, use the coordinates from assetDetails if available
              if (assetDetails?.primaryLocation?.lat && assetDetails?.primaryLocation?.long) {
                setLocationCoords({
                  lat: String(assetDetails.primaryLocation.lat),
                  long: String(assetDetails.primaryLocation.long)
                });
              } else {
                // Fall back to default center
                setLocationCoords({
                  lat: String(DEFAULT_CENTER.lat),
                  long: String(DEFAULT_CENTER.lng)
                });
              }
              setShowMapModal(true);
            }
          });
      } else {
        // If Google Maps is not loaded, use coordinates from assetDetails if available
        if (assetDetails?.primaryLocation?.lat && assetDetails?.primaryLocation?.long) {
          setLocationCoords({
            lat: String(assetDetails.primaryLocation.lat),
            long: String(assetDetails.primaryLocation.long)
          });
        } else {
          // Fall back to default center
          setLocationCoords({
            lat: String(DEFAULT_CENTER.lat),
            long: String(DEFAULT_CENTER.lng)
          });
        }
        setShowMapModal(true);
      }
    } else {
      // No location info at all, use coordinates from assetDetails if available
      if (assetDetails?.primaryLocation?.lat && assetDetails?.primaryLocation?.long) {
        setLocationCoords({
          lat: String(assetDetails.primaryLocation.lat),
          long: String(assetDetails.primaryLocation.long)
        });
      } else {
        // Fall back to default center
        setLocationCoords({
          lat: String(DEFAULT_CENTER.lat),
          long: String(DEFAULT_CENTER.lng)
        });
      }
      setShowMapModal(true);
    }
  };

  const handleLocationChange = (lat: string, lng: string) => {
    // Store the coordinates in state for later use
    const newCoords = {
      lat,
      long: lng
    };
    setLocationCoords(newCoords);
    
    // Optionally, you could immediately fetch address info here too, 
    // but for performance reasons we'll do that only when saving
  };

  const handleSaveLocation = () => {
    if (locationCoords?.lat && locationCoords?.long) {
      // Use Google Maps Geocoding API to get address from coordinates
      if (window.google && window.google.maps) {
        const geocoder = new window.google.maps.Geocoder();
        const latLng = new window.google.maps.LatLng(
          parseFloat(locationCoords.lat || "0"), 
          parseFloat(locationCoords.long || "0")
        );
        
        geocoder.geocode({ location: latLng }, 
          (results: any, status: any) => {
            if (status === 'OK' && results && results.length > 0) {
              // Extract address components
              const addressComponents = results[0].address_components;
              let city = '';
              let state = '';
              let placeName = '';
              
              // Extract city, state and place name from address components
              for (const component of addressComponents) {
                if (component.types.includes('locality')) {
                  city = component.long_name;
                } else if (component.types.includes('administrative_area_level_1')) {
                  state = component.long_name;
                } else if (component.types.includes('sublocality_level_1') || 
                           component.types.includes('neighborhood')) {
                  placeName = component.long_name;
                }
              }
              
              // If we don't have a place name, try to use the first part of the formatted address
              if (!placeName && results[0].formatted_address) {
                const addressParts = results[0].formatted_address.split(',');
                if (addressParts.length > 0) {
                  placeName = addressParts[0].trim();
                }
              }
              
              // Update the form fields with the geocoded address
              const currentLocation = getValues('primaryLocation') || {};
              const humanReadableAddress = results[0].formatted_address || 'Selected location';
              
              const updatedLocation = {
                ...currentLocation,
                lat: parseFloat(locationCoords.lat || "0"),
                long: parseFloat(locationCoords.long || "0"),
                address: humanReadableAddress,
                city: city || currentLocation.city || '',
                state: state || currentLocation.state || '',
                name: placeName || currentLocation.name || 'Selected location',
              };
              
              // Update both the primaryLocation object and the visible form fields
              setValue('primaryLocation', updatedLocation);
              setValue('addressdetails', humanReadableAddress);
              setValue('locationname', updatedLocation.name);
              
              // Trigger validation
              trigger('primaryLocation');
              setShowMapModal(false);
            } else {
              // If first geocoding attempt fails, try again with a different approach
              geocoder.geocode(
                { 
                  location: {
                    lat: parseFloat(locationCoords.lat || "0"),
                    lng: parseFloat(locationCoords.long || "0")
                  }
                }, 
                (retryResults: any, retryStatus: any) => {
                  if (retryStatus === 'OK' && retryResults && retryResults.length > 0) {
                    // Successfully got address on second attempt
                    const addressComponents = retryResults[0].address_components;
                    let placeName = '';
                    let city = '';
                    let state = '';
                    let pincode = '';
                    
                    // Extract detailed address components
                    for (const component of addressComponents) {
                      if (component.types.includes('sublocality_level_1') || 
                          component.types.includes('neighborhood') ||
                          component.types.includes('locality')) {
                        placeName = component.long_name;
                      } else if (component.types.includes('administrative_area_level_2')) {
                        city = component.long_name;
                      } else if (component.types.includes('administrative_area_level_1')) {
                        state = component.long_name;
                      } else if (component.types.includes('postal_code')) {
                        pincode = component.long_name;
                      }
                    }
                    
                    // If city not found, try to use locality as city
                    if (!city) {
                      for (const component of addressComponents) {
                        if (component.types.includes('locality')) {
                          city = component.long_name;
                          break;
                        }
                      }
                    }
                    
                    // If we still don't have a place name, use first component or point of interest
                    if (!placeName) {
                      for (const component of addressComponents) {
                        if (component.types.includes('point_of_interest') || 
                            component.types.includes('route')) {
                          placeName = component.long_name;
                          break;
                        }
                      }
                      
                      // Last resort: use first component if available
                      if (!placeName && addressComponents.length > 0) {
                        placeName = addressComponents[0].long_name;
                      }
                    }
                    
                    // Create a formatted address
                    const currentLocation = getValues('primaryLocation') || {};
                    const humanReadableAddress = retryResults[0].formatted_address;
                    
                    const updatedLocation = {
                      ...currentLocation,
                      lat: parseFloat(locationCoords.lat || "0"),
                      long: parseFloat(locationCoords.long || "0"),
                      address: humanReadableAddress,
                      name: placeName || 'Selected location',
                      city: city || '',
                      state: state || '',
                      pincode: pincode || ''
                    };
                    
                    setValue('primaryLocation', updatedLocation);
                    setValue('addressdetails', humanReadableAddress);
                    setValue('locationname', updatedLocation.name);
                    trigger('primaryLocation');
                    setShowMapModal(false);
                  } else {
                    // Both geocoding attempts failed, format in a readable way
                    const currentLocation = getValues('primaryLocation') || {};
                    const lat = parseFloat(locationCoords.lat || "0").toFixed(6);
                    const lng = parseFloat(locationCoords.long || "0").toFixed(6);
                    const humanReadableAddress = `Location at coordinates ${lat}, ${lng}`;
                    
                    const updatedLocation = {
                      ...currentLocation,
                      lat: parseFloat(locationCoords.lat || "0"),
                      long: parseFloat(locationCoords.long || "0"),
                      address: humanReadableAddress,
                      name: currentLocation.name || 'Map location',
                    };
                    
                    setValue('primaryLocation', updatedLocation);
                    setValue('addressdetails', humanReadableAddress);
                    setShowMapModal(false);
                  }
                }
              );
            }
          });
      } else {
        // If Google Maps is not available, just use the coordinates
        const currentLocation = getValues('primaryLocation') || {};
        // Format the coordinates with fewer decimal places
        const lat = parseFloat(locationCoords.lat || "0").toFixed(6);
        const lng = parseFloat(locationCoords.long || "0").toFixed(6);
        const humanReadableAddress = `Location at coordinates ${lat}, ${lng}`;
        
        const updatedLocation = {
          ...currentLocation,
          lat: parseFloat(locationCoords.lat || "0"),
          long: parseFloat(locationCoords.long || "0"),
          address: humanReadableAddress,
        };
        
        setValue('primaryLocation', updatedLocation);
        setValue('addressdetails', humanReadableAddress);
        setShowMapModal(false);
      }
    } else {
      // If no coordinates, just close the modal
      setShowMapModal(false);
    }
  };

  return (
    <>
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
            <Row className="position-relative">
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
                onMapButtonClick={handleShowMapClick}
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
            OnSubmitHandler();
          }}
          onNoClick={() => {
            setModalOpen(false);
          }}
        />

        <Modal show={showMapModal} onHide={() => setShowMapModal(false)} size="lg" centered backdrop="static">
          <Modal.Header closeButton>
            <Modal.Title>Select Location</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {locationCoords && showMapModal && (
              <>
                <div className="mb-3">
                  <h6 className="mb-2 fw-bold">How to select your location:</h6>
                  <ul className="mb-3">
                    <li>Search for a location using the search box</li>
                    <li>Click anywhere on the map to place the marker</li>
                    <li>Fine-tune by dragging the marker to the exact position</li>
                  </ul>
                </div>
                <InteractiveMap 
                  initialLat={locationCoords.lat || '0'}
                  initialLng={locationCoords.long || '0'}
                  onLocationChange={handleLocationChange}
                />
              </>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowMapModal(false)} className="py-0 px-3" style={{ height: '41px', lineHeight: '1', fontSize: '16px' }}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveLocation} className="py-0 px-3" style={{ height: '41px', lineHeight: '1', fontSize: '16px' }}>
              Save Location
            </Button>
          </Modal.Footer>
        </Modal>
      </Form>
    </>
  );
}
