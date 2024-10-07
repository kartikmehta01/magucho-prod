'use client';

import { SchedulePathUrl, SlotDayStatus } from '@/features/AssetDetails/types';
import {
  assetScheduleAPI,
  useGetSlotScheduleTypeQuery,
} from '@/service/assetScheduleApi';
import { memo, useCallback, useEffect, useState } from 'react';
import {
  setRefetchSchedule,
  setSlotScheduling,
} from '@/segments/booking.slice';
import { useAppDispatch, useAppSelector } from '@/hooks';

import { ASSET_SCHEDULE } from 'constants/queryKey';
import { AssestTypes } from '@/types';
import CalendorSelection from '../CalendorSelection';
import { OptionsProps } from '@/elements/Select';
import SearchableSelect from '@/components/SearchableSelect';
import SlotPriceOptionBtn from '../SlotPriceOptionBtn';
import { mapSlotScheduleToOptions } from '../../constant/static';
import moment from 'moment';

type SlotScheduleProp = {
  typeOfAsset: AssestTypes;
  id: string;
  isSchedulePresent: boolean;
  setIsSchedulePresent: React.Dispatch<React.SetStateAction<boolean>>;
  isMobileView?: boolean;
};

const ScheduleSelectionBtn = memo(
  ({
    typeOfAsset,
    id,
    isSchedulePresent,
    setIsSchedulePresent,
    isMobileView = false,
  }: SlotScheduleProp) => {
    const [url, setUrl] = useState<string>('');
    const { data: slotScheduleData } = useGetSlotScheduleTypeQuery(
      { url },
      {
        skip: url.length ? false : true,
        refetchOnMountOrArgChange: true,
      },
    );
    const { slotScheduling, refetchSchedule } = useAppSelector(
      (state) => state.bookingSlice,
    );
    const dispatch = useAppDispatch();

    const [possibleOptions, setPossibleOptions] = useState<OptionsProps[]>([]);

    const onOptionChange = useCallback(
      (id: string) => {
        const schduleItem = slotScheduleData?.schedule.find(
          (item) => item.id === id,
        );
        schduleItem && dispatch(setSlotScheduling(schduleItem));
      },
      [slotScheduleData, setSlotScheduling],
    );

    useEffect(() => {
      if (slotScheduleData) {
        // Removed historical check from user portal, to enable this uncomment this line of code
        // const nonHistoricalList = slotScheduleData.schedule?.filter(
        //   (item) => !item.isHistorical,
        // );
        // const options = mapSlotScheduleToOptions(nonHistoricalList);
        const options = mapSlotScheduleToOptions(slotScheduleData.schedule);
        options && options.length > 0
          ? setPossibleOptions(options)
          : setIsSchedulePresent(false);
      } else if (slotScheduleData === null) {
        setIsSchedulePresent(false);
      }
    }, [slotScheduleData]);

    useEffect(() => {
      if (typeOfAsset && typeOfAsset !== AssestTypes.PRODUCT) {
        let url = SchedulePathUrl[typeOfAsset];
        url = url.replace('{id}', id);
        setUrl(url);
      }
    }, [id]);

    useEffect(() => {
      if (
        typeOfAsset &&
        typeOfAsset !== AssestTypes.PRODUCT &&
        refetchSchedule
      ) {
        dispatch(assetScheduleAPI.util.invalidateTags([ASSET_SCHEDULE]));
        dispatch(setRefetchSchedule(false));
      }
    }, [refetchSchedule]);

    const isScheduleValid = useCallback(() => {
      if (possibleOptions.length === 1) {
        const schduleItem = slotScheduleData?.schedule.find(
          (item) => item.id === possibleOptions[0].value,
        );
        if (schduleItem && schduleItem.status === SlotDayStatus.AVAILABLE) {
          const CustomStart = moment(schduleItem.startDate);
          const currentDate = moment();
          if (
            !CustomStart.isBefore(currentDate, 'day') &&
            schduleItem.status === SlotDayStatus.AVAILABLE
          ) {
            return true;
          }
        }
      }
      return false;
    }, [possibleOptions, slotScheduleData?.schedule]);

    useEffect(() => {
      if (slotScheduleData && possibleOptions && possibleOptions.length > 0) {
        const exist = slotScheduleData.schedule.find(
          (item) => item.id === slotScheduling?.id,
        );
        !exist && onOptionChange(possibleOptions[0].value);
        !isSchedulePresent && setIsSchedulePresent(true);
      }
    }, [slotScheduleData, possibleOptions]);

    useEffect(() => {
      if (isScheduleValid()) {
        possibleOptions.length === 1 &&
          onOptionChange(possibleOptions[0].value);
      }
    }, [slotScheduleData, slotScheduleData?.schedule]);

    return (
      <div className="header-with-btn">
        {slotScheduleData &&
          slotScheduleData?.schedule &&
          possibleOptions.length >= 1 && (
            <div className="first-selectbox">
              {possibleOptions &&
                (!slotScheduleData?.isMultiday &&
                slotScheduleData?.isRecurring ? (
                  <CalendorSelection
                    slotSchedule={slotScheduleData}
                    onOptionChange={onOptionChange}
                    disabled={
                      possibleOptions &&
                      possibleOptions.length <= 1 &&
                      isScheduleValid()
                    }
                  />
                ) : possibleOptions.length > 0 ? (
                  <SearchableSelect
                    label="Schedule"
                    name="Schedule"
                    className={isMobileView ? 'compact-mobile-select-btn' : ''}
                    required={false}
                    options={[...possibleOptions]}
                    defaultValue={
                      possibleOptions[
                        possibleOptions.findIndex(
                          (item) => item.value === slotScheduling?.id ?? '',
                        )
                      ] ?? ''
                    }
                    disabled={
                      possibleOptions &&
                      possibleOptions.length <= 1 &&
                      isScheduleValid()
                    }
                    onChange={(e) => {
                      onOptionChange(e as string);
                    }}
                  />
                ) : (
                  <p>Not Available</p>
                ))}
            </div>
          )}
        {slotScheduleData &&
          possibleOptions &&
          possibleOptions.length <= 1 &&
          !isScheduleValid() && <p>Not Available</p>}
        <SlotPriceOptionBtn
          typeOfAsset={typeOfAsset}
          assetId={id}
          isMobileView={isMobileView}
        />
      </div>
    );
  },
);

export default ScheduleSelectionBtn;
