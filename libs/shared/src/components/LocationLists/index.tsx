import { AssestTypes, LocationWithAddress } from '@/types';
import { Col, Row } from '@/React-Bootstrap';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import AutoCompleteAddress from '@/elements/AutoCompleteAddress';
import { CREATE_ASSET_STEP_4 } from 'constants/vendor.validations';
import { MAX_NUMBER_OF_DYNAMIC_SECTION } from 'constants/config';
import Manipulation from '../Manipulation';
import { hasValidationRules } from 'lib/helper/functional';
import { mappedInfoDescription } from 'constants/static';

interface LocationListsProps {
  errors: any;
  register: any;
  disabled?: boolean;
  getValues(name?: string): LocationWithAddress[];
  setValue(name: string, content: any): void;
  previousList?: LocationWithAddress[];
  typeOfAssest: AssestTypes;
  isDisabled: boolean;
}

export default function LocationLists({
  register,
  errors,
  disabled = false,
  previousList,
  setValue,
  getValues,
  typeOfAssest,
  isDisabled,
}: LocationListsProps) {
  const [localList, setLocalList] = useState<LocationWithAddress[]>();

  const updatedSortedList = useMemo(() => {
    if (localList) {
      const copyOfExistingList = [...localList];
      return copyOfExistingList.sort((a, b) => a.order - b.order);
    }
    return [];
  }, [localList]);

  const isAdd = useMemo(() => {
    if (!localList) return true;
    if (localList.length === 0) return true;
    if (localList.length < MAX_NUMBER_OF_DYNAMIC_SECTION) return true;
    return false;
  }, [localList]);

  useEffect(() => {
    if (previousList && previousList.length !== 0) {
      setTheUpdateList(previousList);
    }
  }, [previousList]);

  useEffect(() => {
    if (!localList || localList?.length === 0) {
      setTheUpdateList(
        [
          {
            city: '',
            name: '',
            state: '',
            address: '',
            order: 1,
          },
        ],
        false,
      );
      return;
    }
    const copyOfList = [...localList];
    if (copyOfList.length === 0) {
      const copyList = [...localList];
      copyList.sort((a, b) => b.order - a.order);
      setTheUpdateList(
        [
          ...localList,
          {
            order: copyList[0].order + 1,
            city: '',
            name: '',
            state: '',
            address: '',
          },
        ],
        false,
      );
    }
  }, [localList]);

  const setTheUpdateList = (
    list: LocationWithAddress[],
    isAddToHook?: boolean,
  ) => {
    isAddToHook = isAddToHook === undefined ? true : isAddToHook;
    if (list.length) {
      const copyOfExistingList = [...list];
      const sortedList = copyOfExistingList.sort((a, b) => a.order - b.order);
      setLocalList(sortedList);
      if (isAddToHook) {
        setValue('locations', sortedList);
        list.map((item) => {
          setValue(`locationname${item.order}`, item.name);
          setValue(`addressdetails${item.order}`, item.address);
        });
      }
    } else {
      setLocalList([]);
      setValue('locations', []);
      setValue(`locationname1`, '');
      setValue(`addressdetails1`, '');
    }
  };

  const handleAddSection = useCallback(
    (afterOrder: number) => {
      if (localList) {
        const value = {
          city: '',
          name: '',
          state: '',
          address: '',
          order: afterOrder + 1,
        };
        const copyList = [...localList];
        copyList.sort((a, b) => a.order - b.order);
        const indexOfWhereToPlace = copyList.findIndex(
          (item) => item.order === afterOrder,
        );
        copyList.splice(indexOfWhereToPlace, 0, value);
        let skipOrderUpdate = true;
        const mappedArray = copyList.map((item) => {
          if (item.order >= afterOrder + 1) {
            if (skipOrderUpdate) {
              skipOrderUpdate = false;
              return item;
            }
            const updatedObject = { ...item, order: item.order + 1 };
            return updatedObject;
          }
          return item;
        });
        setTheUpdateList(mappedArray);
      }
    },
    [localList],
  );

  const handleRemove = useCallback(
    (orderIdToRemove: number) => {
      if (localList) {
        const copyList = [...localList];
        const updatedList = copyList.filter(
          (item) => item.order !== orderIdToRemove,
        );
        setTheUpdateList(updatedList);
      }
    },
    [localList],
  );

  const currentValue = useRef<LocationWithAddress[] | undefined>();

  useEffect(() => {
    currentValue.current = localList;
  }, [localList]);

  const handleContentChange = useCallback(
    (value: LocationWithAddress, order: number) => {
      if (currentValue.current && currentValue.current.length) {
        const copyOfExistingList = [...currentValue.current];
        const updatedList = copyOfExistingList.map((item) => {
          if (item.order === order) {
            const updatedItem = { ...item };
            if (value?.hasOwnProperty('name')) {
              updatedItem.name = value.name;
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
            if (value?.hasOwnProperty('address')) {
              updatedItem.address = value.address;
            }
            return updatedItem;
          }
          return item;
        });
        setTheUpdateList(updatedList);
      }
    },
    [currentValue],
  );

  return (
    <>
      {updatedSortedList?.map((one, index) => (
        <div key={one.order}>
          <Row>
            <AutoCompleteAddress
              required={hasValidationRules('locations', CREATE_ASSET_STEP_4)}
              name="locations"
              getValues={getValues}
              item={one}
              label="Location address (select or manually add)"
              type="text"
              defaultLocationName={`locationname${one.order}`}
              defaultAddressName={`addressdetails${one.order}`}
              setValue={(_: string, value: any) =>
                handleContentChange(value, one.order)
              }
              hoverTitleAddress={
                mappedInfoDescription.ASSET_CREATION_INFO.HOME
                  .LOCATION_ADDRESS_STEP
              }
              placeholder="Enter address"
              errors={errors}
              md={6}
              register={register}
              typeOfAssest={typeOfAssest}
              disabled={isDisabled}
              index={index}
            />
            <Col md={2}>
              <Manipulation
                index={one.order}
                handleAddSection={handleAddSection}
                handleRemove={handleRemove}
                wantDelete={true}
                wantAdd={isAdd}
              />
            </Col>
          </Row>
          {updatedSortedList.length - 1 !== index && (
            <div className="divider" />
          )}
        </div>
      ))}
    </>
  );
}
