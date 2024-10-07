'use client';

import {
  DayPriceOptionResp,
  ScheduledSlotPathUrl,
  ScheduledSlotResp,
} from '@/features/AssetDetails/types';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import { SlotPriceOptionArray, SlotPriceOptionType } from '../../types';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import {
  setSelectedSlot,
  setSlotPriceOptionSelected,
  setSlotScheduling,
} from '@/segments/booking.slice';
import { useAppDispatch, useAppSelector } from '@/hooks';

import { AssestTypes } from 'types/asset';
import Icon from '@/components/Icon';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { PEOPLE } from '@/assets/images';
import SlotPriceOptionQuantity from '../SlotPriceOptionQuantity';
import { useGetDaySlotOptionDetailMutation } from '@/service/assetScheduleApi';

const SlotPriceOptionBtn = memo(
  ({
    typeOfAsset,
    assetId,
    isMobileView = false,
  }: {
    typeOfAsset: AssestTypes;
    assetId: string;
    isMobileView?: boolean;
  }) => {
    const { selectedSlot, slotPriceOptionSelected } = useAppSelector(
      (state) => state.bookingSlice,
    );
    const modalRef = useRef<HTMLDivElement>(null);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [getDaySlotOptionDetail, dateResponse] =
      useGetDaySlotOptionDetailMutation();
    const [editDateOptionUrl, setEditDateOptionUrl] = useState<string>();
    const [quantity, setQuantity] = useState<number>(0);
    const [listOfElements, setListOfElements] = useState<DayPriceOptionResp[]>(
      [],
    );
    const [priceOptionListPerDay, setPriceOptionListPerDay] = useState<
      DayPriceOptionResp[] | undefined
    >([]);
    const [isSlotFilled, setIsSlotFilled] = useState<boolean>(false);
    const dispatch = useAppDispatch();
    const [externalError, setExternalError] = useState<string>('');

    useEffect(() => {
      if (selectedSlot?.id && editDateOptionUrl) {
        getDaySlotOptionDetail({ url: editDateOptionUrl });
      }
    }, [selectedSlot?.id, editDateOptionUrl]);

    useEffect(() => {
      if (selectedSlot && selectedSlot.id) {
        const urlDayTemplate = ScheduledSlotPathUrl[typeOfAsset];

        const url =
          urlDayTemplate && urlDayTemplate.replace('{id}', selectedSlot.id);
        setEditDateOptionUrl(url);
      }
    }, [selectedSlot]);

    useEffect(() => {
      const handleClickOutside = (event: any) => {
        if (modalRef.current && !modalRef.current.contains(event.target)) {
          setIsModalOpen(false);
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, []);

    const customOptions = (
      responseOptions?: DayPriceOptionResp[],
    ): DayPriceOptionResp[] => {
      if (responseOptions && responseOptions.length > 0) {
        return responseOptions;
      }
      return [];
    };

    const slotSwitches = useCallback(
      (options: DayPriceOptionResp[], data?: ScheduledSlotResp) => {
        if (
          data &&
          slotPriceOptionSelected?.priceOption &&
          slotPriceOptionSelected?.forSlotId !== data.id &&
          options
        ) {
          const optionsUpdated: SlotPriceOptionArray[] = [];
          const tempSlots = slotPriceOptionSelected?.priceOption
            ? [...slotPriceOptionSelected.priceOption]
            : [];
          options?.map((item) => {
            const existing =
              tempSlots &&
              tempSlots.find((x) => x.priceOptionId === item.priceOptionId);
            if (existing) {
              optionsUpdated.push({
                ...item,
                quantity: existing.quantity,
              });
            }
            return {
              ...item,
              isEnable: item.isEnable,
            };
          });
          if (optionsUpdated.length === 0 && options?.length) {
            const defaultItem = options?.find((item) => item.isDefault);
            if (defaultItem) {
              optionsUpdated.push({ ...defaultItem, quantity: 1 });
            }
          }

          if (optionsUpdated && optionsUpdated.length > 0) {
            const newData: SlotPriceOptionType = {
              forSlotId: data?.id,
              priceOption: optionsUpdated,
            };

            dispatch(setSlotPriceOptionSelected(newData));
          } else {
            const newItem = {
              priceOptionId: options[0].priceOptionId,
              price: options[0].price,
              name: options[0].name,
              quantity: 1,
              id: options[0].id,
              isEnable: options[0].isEnable,
              isDefault: options[0].isDefault,
            };
            const newData: SlotPriceOptionType = {
              forSlotId: data?.id,
              priceOption: [newItem],
            };
            dispatch(setSlotPriceOptionSelected(newData));
          }
        }
      },
      [slotPriceOptionSelected],
    );

    useEffect(() => {
      if (dateResponse.isError) {
        if ('data' in dateResponse.error) {
          return;
        }
      }
      if (dateResponse.isSuccess) {
        if ('data' in dateResponse.data && dateResponse.data.data) {
          const options: DayPriceOptionResp[] = customOptions(
            dateResponse.data.data?.priceOptions,
          );
          setPriceOptionListPerDay(dateResponse.data.data?.priceOptions);
          slotSwitches(options, dateResponse.data.data);
          options.length > 0 && setListOfElements(options);
        }
      }
    }, [dateResponse]);

    useEffect(() => {
      if (
        listOfElements &&
        listOfElements.length > 0 &&
        !slotPriceOptionSelected &&
        !isModalOpen
      ) {
        let defaultItem = listOfElements.find((item) => item.isDefault);
        if (!defaultItem && listOfElements.length > 0) {
          defaultItem = listOfElements[0];
        }
        if (selectedSlot && selectedSlot.id && defaultItem) {
          let option: SlotPriceOptionArray = {
            priceOptionId: defaultItem.priceOptionId,
            price: defaultItem.price,
            name: defaultItem.name,
            quantity: 1,
          };
          if (defaultItem && defaultItem.id) {
            option = {
              ...option,
              id: defaultItem.id,
            };
          }
          if (!defaultItem?.id) {
            option = { ...option, id: defaultItem.id };
          }
          if (defaultItem && 'isEnable' in defaultItem) {
            option = {
              ...option,
              isEnable: defaultItem.isEnable,
            };
          }
          const newOption = {
            forSlotId: selectedSlot?.id,
            priceOption: [option],
          };
          dispatch(setSlotPriceOptionSelected(newOption));
        }
      }
    }, [listOfElements, slotPriceOptionSelected, selectedSlot, isModalOpen]);

    useEffect(() => {
      if (
        priceOptionListPerDay &&
        priceOptionListPerDay.length > 0 &&
        slotPriceOptionSelected &&
        !slotPriceOptionSelected.priceOption
      ) {
        const updatedSelectedOption = { ...slotPriceOptionSelected };
        const updatedPriceList = updatedSelectedOption.priceOption.map(
          (item) => {
            const foundItem = priceOptionListPerDay.find(
              (x) => x.priceOptionId === item.priceOptionId,
            );
            if (foundItem) {
              return { ...item, ...foundItem, id: foundItem.id };
            } else {
              return item;
            }
          },
        );
        const newOption = {
          ...updatedSelectedOption,
          priceOption: updatedPriceList,
        };
        dispatch(setSlotPriceOptionSelected(newOption));
      }
    }, [slotPriceOptionSelected, priceOptionListPerDay]);

    useEffect(() => {
      if (
        slotPriceOptionSelected &&
        selectedSlot &&
        selectedSlot.id &&
        slotPriceOptionSelected.priceOption &&
        slotPriceOptionSelected.priceOption.length > 0
      ) {
        if (selectedSlot.id === slotPriceOptionSelected.forSlotId) {
          let count = 0;
          slotPriceOptionSelected.priceOption.map((item) => {
            if (
              listOfElements.find(
                (listItem) => listItem.priceOptionId === item.priceOptionId,
              )
            ) {
              count += item.quantity;
            }
          });
          setQuantity(count);
        }
      } else {
        setQuantity(0);
      }
    }, [slotPriceOptionSelected, selectedSlot, listOfElements]);

    useEffect(() => {
      if (
        selectedSlot?.id &&
        selectedSlot.bookedQuantity + quantity > selectedSlot.quantity
      ) {
        setIsSlotFilled(true);
        setExternalError(
          `${
            selectedSlot.quantity - selectedSlot.bookedQuantity
          } Slot(s) Available`,
        );
      } else if (
        selectedSlot?.id &&
        selectedSlot.bookedQuantity + quantity < selectedSlot.quantity
      ) {
        isSlotFilled && setIsSlotFilled(false);
        setExternalError('');
      }
    }, [quantity, selectedSlot]);

    const handlePageClose = useCallback(
      (e: any) => {
        dispatch(setSelectedSlot(undefined));
        dispatch(setSlotScheduling(undefined));
      },
      [dispatch],
    );

    useEffect(() => {
      window.addEventListener('beforeunload', (e) => handlePageClose(e));
      return () =>
        window.removeEventListener('beforeunload', (e) => handlePageClose(e));
    }, [handlePageClose]);

    return (
      <div ref={modalRef}>
        <div
          className={`slot-price-option-quantity-btn ${
            (selectedSlot &&
              selectedSlot.bookedQuantity + quantity > selectedSlot.quantity) ||
            quantity === 0
              ? 'error'
              : ''
          }`}
          onClick={() => {
            if (selectedSlot && selectedSlot.id) {
              setIsModalOpen(!isModalOpen);
            }
          }}
        >
          <ImageWithPlaceholder
            src={PEOPLE}
            alt="Dashboard"
            width={24}
            height={24}
            className="menu-icon"
          />
          <div>{quantity}</div>
        </div>
        {isModalOpen && (
          <div
            className={`price-option-modal-container ${
              isMobileView && 'compact-width-option-modal'
            }`}
          >
            <div className="close-btn-container">
              <span
                onClick={() => {
                  setIsModalOpen(false);
                }}
                className="c-pointer material-symbols-outlined"
              >
                <Icon name="close" height={20} width={20} />
              </span>
            </div>
            <div className="price-option-container">
              {listOfElements &&
                [...listOfElements].map((item: DayPriceOptionResp) => (
                  <div
                    className={`header-with-btn ${item.id ? '' : 'mb-0'}`}
                    key={item.priceOptionId}
                  >
                    {item.id && (
                      <>
                        <div className="option-name-price">
                          <div className="price">
                            {item.name}{' '}
                            {item.description && (
                              <OverlayTrigger
                                delay={{ show: 250, hide: 400 }}
                                overlay={(props: any) => (
                                  <Tooltip {...props}>
                                    {item.description}
                                  </Tooltip>
                                )}
                              >
                                <div className="price-desc">
                                  <Icon name="info" height={15} width={15} />
                                </div>
                              </OverlayTrigger>
                            )}
                          </div>
                          <div>
                            {/* {item.status && item.status !== DayStatus.AVAILABLE
                              ? `Not Available`
                              : `₹${item.price}`} */}
                            ₹{item.price}
                          </div>
                        </div>
                        <SlotPriceOptionQuantity
                          isSlotFilled={isSlotFilled}
                          priceOption={item}
                          setExternalError={setExternalError}
                          externalError={externalError}
                        />
                      </>
                    )}
                  </div>
                ))}
              {externalError && (
                <p className="text-danger mt-2">{externalError}</p>
              )}
            </div>
          </div>
        )}
      </div>
    );
  },
);

export default SlotPriceOptionBtn;
