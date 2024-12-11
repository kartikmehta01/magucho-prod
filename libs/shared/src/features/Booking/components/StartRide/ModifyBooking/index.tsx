"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import moment from "moment";
import "./../index.scss";
import { useUpdatePickupTimeMutation } from "../../../../../store/apiServices/driveExperienceApi";

import { BookedAssetResp } from "@/features/Booking/types";
import { useGetBookingDetailsQuery } from "@/service/bookingApi";
import { ARROWBACK, CLOSE } from "@/assets/images";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";

const ModifyBooking = () => {
    const params = useSearchParams();
    const bookingNumber = params.get("bookingNumber");  
    const [updatePickupTime] = useUpdatePickupTimeMutation();
  const router = useRouter();
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    data: bookingDetails,
  } = useGetBookingDetailsQuery(
    {
      id: bookingNumber || '',
    },
    {
      refetchOnMountOrArgChange: true,
    },
  );
  useEffect(() => {
    if (bookingDetails && 'data' in bookingDetails) {
        const bookingData = bookingDetails.data as BookedAssetResp;
        setSelectedTime(bookingData.pickupTime || bookingData.schedule.startTime || '');
    }
  }, [bookingDetails]);

  // Generate hours (00-23)
  const generateHours = () => {
    // keep the hours in the future and before 8 pm 
    const currentTime = moment();
    const currentHour = currentTime.hour();
    const hours = Array.from({ length: 20 }, (_, i) => i.toString().padStart(2, '0'));
    
    return hours.slice(currentHour, hours.length);
  };

  // Generate minutes (00, 15, 30, 45)
  const generateMinutes = () => {
    return ['00', '15', '30', '45'];
  };

  // Modified time handling
  const handleTimeChange = (type: 'hour' | 'minute', value: string) => {
    const [currentHour, currentMinute] = selectedTime.split(':');
    const newTime = type === 'hour' 
      ? `${value}:${currentMinute}:00`
      : `${currentHour}:${value}:00`;
    setSelectedTime(newTime);
  };

  const handleTimeSelect = async () => {
    try {
      setIsLoading(true);
      setError(null);
      console.log(selectedTime);
        if(selectedTime.split(':')[0] === '' || selectedTime.split(':')[1] === '' || selectedTime.split(':')[1] === 'undefined'){
            setError("Please select a time");
            return;
        }
      const response = await updatePickupTime({ bookingNumber: bookingNumber || '', pickupTime: selectedTime });
      if(response && 'data' in response){
        router.push('/mobile-bookings');
      } else {
        setError("Failed to update pickup time. Please try again.");
      }
    } catch (err) {
      setError("Failed to update pickup time. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReschedule = () => {
    const BaseURL = String(process.env.NEXT_PUBLIC_APP_URL);
    const url = `${BaseURL}/mahindra-wonder-on-wheels/booking/contact-form/booking-details?bookingNo=${bookingNumber}`;
    window.open(url, "_blank");
  };

  return (
    <div className="modify-booking-container">
      <div className="icons">
        <div className="back-icon">
          <ImageWithPlaceholder
            src={ARROWBACK}
            alt="back"
            width={24}
            height={24}
            className="back-icon"
            color="#000"
            onClick={() => router.back()}
          />
        </div>
        <div className="close-icon">
          <ImageWithPlaceholder
            src={CLOSE}
            alt="close"
            width={24}
            height={24}
            className="close-icon"
            color="#000"
            onClick={() => router.push('/mobile-bookings')}
          />
        </div>
      </div>

      <h2>Modify Pickup Time</h2>
      
      <div className="time-selection">
        <h3>Select pickup time</h3>
        <div className="time-dropdowns">
          <select
            value={selectedTime.split(':')[0]}
            onChange={(e) => handleTimeChange('hour', e.target.value)}
            className="time-dropdown"
          >
            <option value="">Hour</option>
            {generateHours().map((hour) => (
              <option key={hour} value={hour}>
                {hour}
              </option>
            ))}
          </select>

          <select
            value={selectedTime.split(':')[1]}
            onChange={(e) => handleTimeChange('minute', e.target.value)}
            className="time-dropdown"
          >
            <option value="00">Minute</option>
            {generateMinutes().map((minute) => (
              <option key={minute} value={minute}>
                {minute}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="action-buttons">
        <button 
          className="update-button"
          onClick={handleTimeSelect}
          disabled={isLoading}
        >
          {isLoading ? 'Updating...' : 'Update Pickup Time'}
        </button>

        <button 
          className="reschedule-button"
          onClick={handleReschedule}
        >
          Reschedule for Another Day
        </button>
      </div>
    </div>
  );
};

export default ModifyBooking;
