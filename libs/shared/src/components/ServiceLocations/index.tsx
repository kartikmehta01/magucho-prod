import Select, { OptionsProps } from '@/elements/Select';
import {
  setSelectedServiceLocation,
  setServiceLocations,
} from '@/segments/location.Slice';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useEffect, useState } from 'react';

import LoadingSpinner from '../LoadingSpinner';
import { LocationWithAddress } from '@/types';
import { showToast } from '@/toast';
import { useGetServiceLocationMutation } from '@/service/serviceLocationApi';

export default function ServiceLocations({
  handleClose,
}: {
  handleClose?: () => void;
}) {
  const [locations, setLocations] = useState<LocationWithAddress[] | null>(
    null,
  );
  const { selectedServiceLocation, serviceLocations } = useAppSelector(
    (state) => state.locationSlice,
  );
  const dispatch = useAppDispatch();
  const [optionsAvail, setOptionAvail] = useState<OptionsProps[]>([]);
  const [getServiceLocation, response] = useGetServiceLocationMutation();

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error.data.message, 'error');
        return;
      }
    }
    if (response.isSuccess) {
      if (response.data.data) {
        setLocations(response.data.data);
        dispatch(setServiceLocations(response.data.data));
      }
    }
  }, [response]);

  useEffect(() => {
    if (!serviceLocations) {
      getServiceLocation({});
    } else {
      setLocations(serviceLocations);
    }
  }, [serviceLocations]);

  useEffect(() => {
    getServiceLocation({});
  }, []);

  const onChange = (val: string) => {
    dispatch(setSelectedServiceLocation(val));
    handleClose && handleClose();
  };

  useEffect(() => {
    if (locations?.length) {
      const tempLocation = locations?.map((item, index) => {
        return { value: item.slug ?? '', label: item.name };
      });
      setOptionAvail([{ label: 'Select', value: '' }, ...tempLocation]);
    }
  }, [locations]);

  return (
    <>
      {optionsAvail ? (
        <Select
          name=""
          required={false}
          value={selectedServiceLocation ?? ''}
          options={optionsAvail}
          onChange={onChange}
          disabledOption=""
        />
      ) : (
        <LoadingSpinner />
      )}
    </>
  );
}
