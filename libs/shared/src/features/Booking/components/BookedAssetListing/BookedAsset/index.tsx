import { ARROWRIGHT, CAMERA, TIME } from "@/assets/images";
import {
  generateLabel,
  getFormattedDateForView,
  getFormattedTimeForView,
  statusLabels,
} from "@/features/Booking/constant/static";

import { APPLICATION_ENDPOINTS } from "constants/endpoints";
import { BookedAssetResp } from "@/features/Booking/types";
import { CALANDERTODAY } from "@/assets/images";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
import Link from "next/link";
import { ROLES } from "@/features/authentication/types";
import { TableStatusText } from "@/components/Table/TableStatusText";
import { getStatusLabel } from "lib/helper/functional";
import "./index.scss";
import Button from "react-bootstrap/esm/Button";
import { useCheckinMutation } from "../../../../../store/apiServices/driveExperienceApi";
import { toast } from "react-toastify";

export default function BookedAsset({
  item,
  role = ROLES.vendor,
}: {
  item: BookedAssetResp;
  role?: ROLES;
}) {
  const [checkin] = useCheckinMutation();

  if (!item) return null;

  const statusAction = getStatusLabel(statusLabels, item.status);
  const pickupTimeString = item.pickupTime
    ? item.pickupTime
    : item.schedule.startTime
      ? `${item.schedule.startTime}`
      : null;

  const handleCheckin = async () => {
    try {
      if (!navigator.geolocation) {
        toast.error("Geolocation is not supported by your browser");
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const response = await checkin({
              bookingNumber: item.bookingNumber,
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            });
            if ('error' in response) {
              toast.error("Failed to checkin");
            } else {
              toast.success("Checked in successfully");
            }
          } catch (error) {
            toast.error("Failed to checkin");
          }
        },
        () => {
          toast.error("Unable to get your location");
        }
      );
    } catch (error) {
      toast.error("Failed to checkin");
    }
  };

  return (
    <div className="asset-container-link">
      {/* <div className="list-image">
        <ImageWithPlaceholder
          src={item?.assetImage ?? CAMERA}
          alt="Camera"
          width={item?.assetImage ? 100 : 24}
          height={item?.assetImage ? 100 : 24}
        />
      </div>
      <div className="content">
        <p>{item.assetName}</p>
        <p>
          Guest - {item.billingFirstName}{' '}
          {item.billingLastName && item.billingLastName}
        </p>
        {item?.options?.map((one) => {
          return (
            <p key={one.name}>
              {one.quantity} X ({one.name})
            </p>
          );
        })}
        <p className="time mb-2">
          <ImageWithPlaceholder
            src={CALANDERTODAY}
            alt="Time"
            width={16}
            height={16}
          />
          {item?.schedule?.startDate &&
            (item?.schedule?.startDate !== item?.schedule?.endDate ? (
              <>
                {generateLabel(item?.schedule?.startDate)} to{' '}
                {generateLabel(item?.schedule?.endDate)}
              </>
            ) : (
              <>{generateLabel(item?.schedule?.startDate)}</>
            ))}
        </p>
        <p className="time">
          {item?.schedule?.startTime && (
            <ImageWithPlaceholder
              src={TIME}
              alt="Time"
              width={16}
              height={16}
            />
          )}
          {item?.schedule?.startTime &&
            getFormattedTimeForView(
              item.schedule.startTime,
              item.schedule.endTime,
            )}
          <TableStatusText
            backgroundColor={statusAction.backgroundColor}
            color={statusAction.color}
            label={statusAction.label}
          />
        </p>
      </div> */}

      <div className="asset-container">
        <div className="top-section">
          <div className="booking-id">
            <h3>BOOKING ID</h3>
            <p>{item.bookingNumber}</p>
          </div>
          <Link
            href={`${
              role === ROLES.user
                ? APPLICATION_ENDPOINTS.BOOKINGS
                : APPLICATION_ENDPOINTS.VENDOR_MOBILE_BOOKINGS
            }/${item.bookingNumber}`}
            className="details-link"
          >
            Details{" "}
            <ImageWithPlaceholder
              src={ARROWRIGHT}
              alt="Arrow Right"
              width={14}
              height={14}
            />
          </Link>
        </div>
        <div className="image-section">
          <ImageWithPlaceholder
            src={item?.assetImage ?? CAMERA}
            alt="Camera"
            width={100}
            height={70}
            className="asset-image"
          />
          <div className="asset-name">
            <p>VEHICLE</p>
            <h3>{item.assetName}</h3>
          </div>
        </div>
        {item.status === "STARTED" && (
          <div className="button-container">
            <button className="start-ride-button">
              <Link
                href={`${APPLICATION_ENDPOINTS.START_RIDE}?bookingNumber=${item.bookingNumber}`}
              >
                Drive In Progress
              </Link>
            </button>
          </div>
        )}
        {item.status === "PENDING" && (
          <div className="button-container">
            <button
              className="modify-booking-button"
            >
              <Link
                href={`${APPLICATION_ENDPOINTS.MODIFY_BOOKING}?bookingNumber=${item.bookingNumber}`}
              >
                Modify Booking
              </Link>
            </button>

            <button className="start-ride-button">
              <Link
                href={`${APPLICATION_ENDPOINTS.START_RIDE}?bookingNumber=${item.bookingNumber}`}
              >
                Start Ride{" "}
              </Link>
            </button>
          </div>
        )}
        {item.status === "PENDING" && (
          <div className="button-container">
            <button className="checkin-button" onClick={handleCheckin}>
              Check In
            </button>
          </div>
        )}
        <div className="status-container">
          <div className="">
            {item.schedule.startDate &&
              getFormattedDateForView(
                item.schedule.startDate,
                item.schedule.endDate
              )}
            <br />

            {pickupTimeString &&
              getFormattedTimeForView(pickupTimeString, item.schedule.endTime)}
          </div>
          {item.status !== "PENDING" && item.status !== "STARTED" && (
            <div
              className={`status ${item.status === "COMPLETED" ? "success" : "cancel"}`}
            >
              {item.status}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
