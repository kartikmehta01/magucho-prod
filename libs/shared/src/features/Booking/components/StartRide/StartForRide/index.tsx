'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';
import { useReachedDriveLocationMutation } from '@/service/driveExperienceApi';

type StartForRideProps = {
  onNext: () => void;
  onBack: () => void;
}

interface LocationData {
  coordinates: {
    latitude: number;
    longitude: number;
  };
  timestamp: string;
}

const StartForRide: React.FC<StartForRideProps> = ({ onNext, onBack }) => {
  const [isLoading, setIsLoading] = useState(false);
  const params = useSearchParams();
  const bookingNumber = params.get("bookingNumber");
  const [reachedDriveLocation] = useReachedDriveLocationMutation();

  const handleStartRide = async () => {
    try {
      setIsLoading(true);

      const locationData = await getCurrentLocation();
      
      if (!locationData || !bookingNumber) {
        toast.error("Unable to get location. Please try again.");
        return;
      }

      const response = await reachedDriveLocation({
        bookingNumber,
        latitude: locationData.coordinates.latitude,
        longitude: locationData.coordinates.longitude,
      });

      if ('error' in response) {
        throw new Error('Failed to start ride');
      }

      toast.success("Ride started successfully!");
      onNext();

    } catch (error) {
      console.error('Error starting ride:', error);
      toast.error("Failed to start ride. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getCurrentLocation = (): Promise<LocationData | null> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        toast.error("Geolocation is not supported by your browser");
        resolve(null);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const locationData: LocationData = {
            coordinates: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude
            },
            timestamp: new Date().toISOString()
          };
          resolve(locationData);
        },
        (error) => {
          console.error('Error getting location:', error);
          toast.error("Unable to get your location. Please check your location permissions.");
          resolve(null);
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0
        }
      );
    });
  };

  return (
    <div className="content">
      {/* <div className="success-container"> */}
        {/* Location Icon */}
        <div className="location-icon" style={{marginBottom: '20px', alignSelf: 'center', marginTop: '20px' }}>
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 13.3334C30.8 13.3334 23.3334 20.8001 23.3334 30.0001C23.3334 42.5001 40 63.3334 40 63.3334C40 63.3334 56.6667 42.5001 56.6667 30.0001C56.6667 20.8001 49.2 13.3334 40 13.3334ZM40 35.8334C36.3334 35.8334 33.3334 32.8334 33.3334 29.1667C33.3334 25.5001 36.3334 22.5001 40 22.5001C43.6667 22.5001 46.6667 25.5001 46.6667 29.1667C46.6667 32.8334 43.6667 35.8334 40 35.8334Z" 
                  fill="#1A1A1A"/>
          </svg>
        </div>

        {/* Success Message */}
        <div className="message-container">
        <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            marginBottom: '20px',
            textAlign: 'center',
            width: '100%'
          }}>
            You've Reached the Drive Location!
          </h2>
          <p className="instruction" style={{textAlign: 'center', marginTop: '20px' }}>
            You're at the designated starting point. Ready to begin your drive experience?
          </p>
        </div>

      
      {/* </div> */}
        <div className="next-button-container">
          <div className="accept-button-container">
          
            <button 
              className="accept-button" 
              onClick={handleStartRide}
              disabled={isLoading}
            >
              {isLoading ? "Getting Location..." : "Start Ride"}
            </button>
          </div>
        </div>
    </div>
  );
};

export default StartForRide;