import { AssestTypes, PaginationWithoutArgs } from "@/types";
import {
  BookedAssetResp,
  BookingPossibleFilters,
} from "@/features/Booking/types";
import Select, { OptionsProps } from "@/elements/Select";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { APIS_ENDPOINTS } from "constants/endpoints";
import { AssetTypesFiltersWithoutAll } from "constants/static";
import BookedAsset from "../BookedAsset";
import BookingFilterBy from "../BookingFilterBy";
import BookingFilters from "../BookingFilters";
import DesktopBooking from "../../DesktopBooking";
import EmptyList from "@/components/EmptyList";
import InfiniteScroller from "@/features/pagination/components/InfiniteScroller";
import { ROLES } from "@/features/authentication/types";
import { setPageLoader } from "@/segments/loading.Slice";
import { useAppDispatch } from "hooks/storeHook";
import { useGetAllBookingsMutation } from "@/service/bookingApi";
import useListShow from "hooks/useListShow";
import usePagination from "@/features/pagination/hooks/usePagination";
import useResponse from "hooks/useResponse";
import DateRangePicker from "@/elements/ui_v2/DateRangePicker";
import { ICustomDates } from "@/features/ui_v2/Schedule/types";
import "./index.scss";

export default function AllBookedAsset({
  dateRangeOptions,
  setStartScan,
  forMobile = true,
  role,
  scheduleDateRangeOptions,
}: {
  dateRangeOptions?: OptionsProps[];
  scheduleDateRangeOptions?: OptionsProps[];
  setStartScan: React.Dispatch<React.SetStateAction<boolean>>;
  forMobile?: boolean;
  role: ROLES;
}) {
  const dispatch = useAppDispatch();
  const [filterValue, setFilterValue] = useState<BookingPossibleFilters>(
    role === ROLES.user ? { assetType: AssestTypes.EXPERIENCE } : {}
  );
  const [getAllBookings, response] = useGetAllBookingsMutation();
  const [sortTableFilter, setSortTableFilter] = useState<string>("");

  const autoScrollRef = useRef<HTMLDivElement>(null);
  const scrollToTop = useCallback(() => {
    if (autoScrollRef?.current) {
      autoScrollRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [autoScrollRef]);

  const [isDateRangePickerOpen, setIsDateRangePickerOpen] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);

  const handleCloseOutside = useCallback((event: MouseEvent) => {
    const target = event.target as HTMLElement;
    if (datePickerRef.current && !datePickerRef.current.contains(target)) {
      setIsDateRangePickerOpen(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('mousedown', handleCloseOutside);
    return () => {
      document.removeEventListener('mousedown', handleCloseOutside);
    };
  }, [handleCloseOutside]);

  const [dateRange, setDateRange] = useState<
    [ICustomDates, ICustomDates] | ICustomDates
  >([null, null]);

  const { flatList } = useListShow<BookedAssetResp>({
    data: response.data?.data,
    scrollToTop: scrollToTop,
    pageNumber: response.data?.pageInfo?.currentPage,
  });

  const handleErrorCallback = useCallback(() => {
    dispatch(setPageLoader(false));
  }, []);

  const handleSuccessCallback = useCallback(() => {
    dispatch(setPageLoader(false));
  }, []);

  const handleLoadingCallback = useCallback(() => {
    dispatch(setPageLoader(true));
  }, []);

  const { pageInfo } = useResponse({
    response,
    ShowErrorToast: true,
    handleErrorCallback,
    handleSuccessCallback,
    handleLoadingCallback: handleLoadingCallback,
  });

  const checkFilterValue = ({
    key,
    value,
    role,
  }: {
    key: string;
    value?: string;
    role: ROLES;
  }) => {
    if (role === ROLES.user && value) {
      return { [key]: value };
    }
  };

  const filterArgs = useMemo(() => {
    const forWhere = {
      assetType: filterValue.assetType,
      status: filterValue.status,
      startDate: filterValue.bookingStartDate,
      endDate: filterValue.bookingEndDate,
      fullName: filterValue.fullName?.trim(),
    };

    return {
      wantDataOnly: false,
      limit: 5,
      url:
        role === ROLES.user
          ? APIS_ENDPOINTS.userBookings
          : APIS_ENDPOINTS.bookings,
      page: 1,
      ...(Object.keys(forWhere).length &&
        role !== ROLES.user && {
          where: JSON.stringify(forWhere),
        }),
      ...(Object.keys(sortTableFilter).length && {
        sort: JSON.stringify([sortTableFilter]),
      }),
      ...(filterValue.search && { search: filterValue.search?.trim() }),
      ...checkFilterValue({
        key: "bookingDateRange",
        value: filterValue?.bookingDateRange,
        role,
      }),
      ...checkFilterValue({
        key: "fullName",
        value: filterValue?.fullName?.trim(),
        role,
      }),
      ...checkFilterValue({
        key: "bookingStartDate",
        value: filterValue?.bookingStartDate as string,
        role,
      }),
      ...checkFilterValue({
        key: "bookingEndDate",
        value: filterValue?.bookingEndDate as string,
        role,
      }),
      ...checkFilterValue({
        key: "scheduleDateRange",
        value: filterValue?.scheduleDateRange,
        role,
      }),
      ...checkFilterValue({
        key: "scheduleEndDate",
        value: filterValue?.scheduleEndDate as string,
        role,
      }),
      ...checkFilterValue({
        key: "assetType",
        value: filterValue?.assetType as string,
        role,
      }),
      ...checkFilterValue({
        key: "scheduleStartDate",
        value: filterValue?.scheduleStartDate as string,
        role,
      }),
      ...checkFilterValue({
        key: "status",
        value: filterValue?.status,
        role,
      }),
      ...(sortTableFilter && {
        sort: sortTableFilter,
      }),
    };
  }, [
    filterValue.assetType,
    filterValue.bookingDateRange,
    filterValue.bookingEndDate,
    filterValue.bookingStartDate,
    filterValue.scheduleDateRange,
    filterValue.scheduleStartDate,
    filterValue.scheduleEndDate,
    filterValue.search,
    filterValue.fullName,
    filterValue.status,
    filterValue.assetType,
    filterValue,
    sortTableFilter,
  ]);

  useEffect(() => {
    if (dateRange && !Array.isArray(dateRange)) {
      let startDate = dateRange;
      if (!startDate) {
        return;
      }
      let endDate = new Date(startDate.getTime() + 24 * 60 * 60 * 1000 - 1);
      console.log(startDate, endDate);
      setFilterValue((prev) => ({
        ...prev,
        bookingStartDate: startDate.toISOString(),
        bookingEndDate: endDate.toISOString(),
      }));
    }
  }, [dateRange]);

  const { setPageInfo, setFuncArgs, next } =
    usePagination<PaginationWithoutArgs>(
      getAllBookings,
      filterArgs,
      undefined,
      false
    );

  useEffect(() => {
    if (pageInfo) {
      setPageInfo(pageInfo);
    }
  }, [pageInfo]);

  const handleFilterValue = (val: BookingPossibleFilters) => {
    setFilterValue({ ...val });
  };

  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);

  const handleDateChange = (date: ICustomDates | [ICustomDates, ICustomDates]) => {
    if(Array.isArray(date)){
      setDateRange(date);
    }else{
      setDateRange(date);
    }
  };
  return (
    <>
      <div className="container">
        <div className="inner-title-container">
          {role === ROLES.user && !forMobile ? (
            <div className="filter-small">
              <span className="title-text">Filter by</span>
              <Select
                name="select"
                onChange={(e: string) => {
                  setFilterValue({
                    ...filterValue,
                    assetType: e as AssestTypes,
                  });
                }}
                disabledOption="NotAvailable"
                options={AssetTypesFiltersWithoutAll}
                value={filterValue?.assetType}
                required={false}
              />
            </div>
          ) : null}
        </div>
      </div>
      {forMobile && (
        <div className="filter-container">
          <h2 className="">Your bookings</h2>
          <button
            onClick={() => setIsDateRangePickerOpen(!isDateRangePickerOpen)}
            className="filter-button"
          >
            Date
          </button>
          {isDateRangePickerOpen && (
            <div className="calendar-filter-container" ref={datePickerRef}>
              <DateRangePicker
                selectsRange={false}
                startDate={Array.isArray(dateRange) ? dateRange[0] : null}
                endDate={Array.isArray(dateRange) ? dateRange[1] : null}
                onChange={handleDateChange}
              />
            </div>
          )}
        </div>
      )}

      {forMobile ? (
        <>
          {flatList?.length ? (
            <div className="vendor-mobile-inner pt-0">
              <InfiniteScroller
                next={next}
                height="500px"
                extraClass="vendor-booking-scrollbar"
              >
                <div ref={autoScrollRef} />
                {flatList?.map((item) => (
                  <BookedAsset
                    role={role}
                    key={item?.bookingNumber}
                    item={item}
                  />
                ))}
              </InfiniteScroller>
            </div>
          ) : (
            <EmptyList listName="Bookings" />
          )}
          <BookingFilters
            setStartScan={setStartScan}
            filterValue={filterValue}
            setFilterValue={handleFilterValue}
            dateRangeOptions={dateRangeOptions}
            sortTableFilter={sortTableFilter}
            setSortTableFilter={setSortTableFilter}
            role={role}
            scheduleDateRangeOptions={scheduleDateRangeOptions}
          />
        </>
      ) : role === ROLES.user ? (
        <DesktopBooking
          children={
            flatList && flatList?.length ? (
              <div className="vendor-mobile-inner">
                <InfiniteScroller
                  next={next}
                  height="500px"
                  extraClass="vendor-booking-scrollbar"
                >
                  <div ref={autoScrollRef} style={{ position: "absolute" }} />
                  {flatList?.map((item: BookedAssetResp) => (
                    <BookedAsset
                      role={role}
                      key={item?.bookingNumber}
                      item={item}
                    />
                  ))}
                </InfiniteScroller>
              </div>
            ) : (
              <EmptyList listName="Bookings" />
            )
          }
          filters={
            <BookingFilterBy
              role={role}
              filterValue={filterValue}
              dateRangeOptions={dateRangeOptions}
              setFilterValue={setFilterValue}
              scheduleDateRangeOptions={scheduleDateRangeOptions}
            />
          }
        />
      ) : null}
    </>
  );
}
