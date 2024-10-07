import { AssestTypes, LocationWithAddress } from '@/types';
import { FieldErrors } from 'react-hook-form';
import { useEffect, useState } from 'react';
import MultiSelect from '@/elements/MultiSelect';
import { hasValidationRules } from 'lib/helper/functional';
import { CREATE_PRODUCT_STEP_1, mappedInfoDescription } from '@/constants';
import { useAppDispatch } from 'hooks/storeHook';
import { TagsView } from '@/components/Filters/AssetsFilter';
import { useGetServiceLocationMutation } from '@/service/serviceLocationApi';
import { showToast } from '@/toast';
import { setServiceLocations } from '@/segments/location.Slice';
import { ProductDetails } from '@/features/product/types';

export default function MultipleServiceLocations({
  typeOfAssest,
  isDisabled,
  getValues,
  assetDetails,
  register,
  errors,
}: {
  typeOfAssest: AssestTypes;
  isDisabled: boolean;
  getValues(name: string): [];
  register: any;
  assetDetails?: ProductDetails;
  errors?: FieldErrors;
}) {
  const [getServiceLocation, responseServiceLocations] =
    useGetServiceLocationMutation();
  const [locations, setLocations] = useState<LocationWithAddress[]>([]);
  const [locationPlaceholder, setLocationPlaceholder] = useState<string>();
  const [locationPlaceholderChanged, setLocationPlaceholderChanged] =
    useState(false);
  const dispatch = useAppDispatch();
  useEffect(() => {
    getServiceLocation({});
  }, []);
  useEffect(() => {
    if (locationPlaceholderChanged) {
      const locationsSelected = getValues('locations');
      if (locationsSelected.length >= 0) {
        const placeholder = locationsSelected
          .map((ele: string) => {
            return locations?.find((loc) => loc.id === ele)?.city;
          })
          ?.join(' , ');

        setLocationPlaceholder(placeholder);
      }
      setLocationPlaceholderChanged(false);
    }
  }, [locationPlaceholderChanged]);

  useEffect(() => {
    if (responseServiceLocations.isError) {
      if ('data' in responseServiceLocations.error) {
        showToast(responseServiceLocations.error.data.message, 'error');
        return;
      }
    }
    if (responseServiceLocations.isSuccess) {
      if (responseServiceLocations.data.data) {
        setLocations(responseServiceLocations.data.data);
        dispatch(setServiceLocations(responseServiceLocations.data.data));
      }
    }
  }, [responseServiceLocations]);

  useEffect(() => {
    if (assetDetails && assetDetails?.serviceLocations) {
      const placeholder = assetDetails.serviceLocations
        .map((ele) => {
          return locations?.find((loc) => loc.id === ele.id)?.city;
        })
        ?.join(' , ');
      setLocationPlaceholder(placeholder);
    }
  }, [assetDetails]);

  const transformData = (data?: LocationWithAddress[]) => {
    return data?.map((ele: LocationWithAddress) => {
      return { label: ele?.city, value: ele?.id };
    });
  };
  return (
    <>
      <MultiSelect
        label="Location"
        name="locations"
        placeholder={
          locationPlaceholder && locationPlaceholder?.length
            ? locationPlaceholder
            : 'Select Location'
        }
        register={register}
        getValues={getValues}
        errors={errors}
        options={(transformData(locations) as TagsView[]) ?? []}
        hoverTitle={mappedInfoDescription.ASSET_CREATION_INFO.HOME.LOCATION.replace(
          'asset',
          typeOfAssest,
        )}
        placeholderChanged={setLocationPlaceholderChanged}
        disabled={isDisabled}
        required={hasValidationRules('locations', CREATE_PRODUCT_STEP_1)}
      />
    </>
  );
}
