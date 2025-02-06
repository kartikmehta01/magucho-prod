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
import { DriveExperience, useCheckinMutation, useGetBybookingNumberQuery } from "../../../../../store/apiServices/driveExperienceApi";
import { toast } from "react-toastify";
import Modal from "react-bootstrap/esm/Modal";
import { useEffect, useState } from "react";

export default function BookedAsset({
  item,
  role = ROLES.vendor,
}: {
  item: BookedAssetResp;
  role?: ROLES;
}) {
  const [checkin] = useCheckinMutation();
  const [showModal, setShowModal] = useState(false);

  const [status, setStatus] = useState(() => {
    switch (item.driveExperienceStatus) {
      case 'NOT_STARTED':
        return 'Check In';
      case 'CHECKED_IN':
        return 'Start For Drive Location';
      case 'STARTED_FOR_DRIVE_LOCATION':
        return 'Start Ride';
      default:
        return 'Drive In Progress';
    }
  });

  if (!item) return null;

  const statusAction = getStatusLabel(statusLabels, item.status);
  const pickupTimeString = item.pickupTime
    ? item.pickupTime
    : item.schedule.startTime
      ? `${item.schedule.startTime}`
      : null;

  const handleCheckin = async (tryWithoutLocation = false) => {
    try {
      // If geolocation is not supported or we're trying without location
      if (!navigator.geolocation || tryWithoutLocation) {
        // Show confirmation dialog before proceeding without location
        setShowModal(true);
        return;
      }

      // Try to get location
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
          // If location permission denied or error getting location
          // Show confirmation dialog before proceeding without location
          setShowModal(true);
        },
        { timeout: 5000 } // 5 second timeout for getting location
      );
    } catch (error) {
      toast.error("Failed to checkin");
    }
  };

  const handleConfirmCheckin = async () => {
    try {
      const response = await checkin({
        bookingNumber: item.bookingNumber,
        latitude: null,
        longitude: null,
      });
      
      if ('error' in response) {
        toast.error("Failed to checkin");
      } else {
        toast.success("Checked in successfully");
      }
    } catch (error) {
      toast.error("Failed to checkin");
    } finally {
      setShowModal(false);
    }
  };

  return (
    <>
       <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Location Unavailable</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Would you like to proceed with check-in without location?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleConfirmCheckin}>
            Proceed
          </Button>
        </Modal.Footer>
      </Modal>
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
                {status}
                {/* Start Ride{" "} */}
              </Link>
            </button>
          </div>
        )}
        {/* {item.status === "PENDING" && (
          <div className="button-container">
            <button 
              className="checkin-button" 
              onClick={(e) => {
                e.preventDefault();
                handleCheckin(false);
              }}
            >
              Check In
            </button>
          </div>
        )} */}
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
    </>
  );
}
