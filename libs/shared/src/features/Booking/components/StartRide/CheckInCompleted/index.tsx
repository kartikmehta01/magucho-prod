'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';
import { useStartedForDriveLocationMutation } from '@/service/driveExperienceApi';
type CheckInSuccessProps = {
  onNext: () => void;
  onBack: () => void;
}

interface LocationData {
  latitude: number;
  longitude: number;
}

const CheckInSuccess: React.FC<CheckInSuccessProps> = ({ onNext, onBack }) => {
  const [isLoading, setIsLoading] = useState(false);
  const params = useSearchParams();
  const bookingNumber = params.get("bookingNumber");
  const [startedForDriveLocation] = useStartedForDriveLocationMutation();
  
  const handleStartDrive = async () => {
    try {
      setIsLoading(true);

      // Request location permission
      if (!navigator.geolocation) {
        toast.error("Geolocation is not supported by your browser");
        return;
      }

      // Request permission explicitly
      const permissionResult = await navigator.permissions.query({ name: 'geolocation' });
      
      if (permissionResult.state === 'denied') {
        toast.error("Location permission is required. Please enable location services and try again.");
        return;
      }

      // Get current location after permission granted
      const locationData = await getCurrentLocation();
      
      if (!locationData || !bookingNumber) {
        toast.error("Unable to get location. Please try again.");
        return;
      }

      const response = await startedForDriveLocation({
        bookingNumber,
        latitude: locationData.latitude,
        longitude: locationData.longitude
      });

      if ('error' in response) {
        throw new Error('Failed to start ride');
      }

      toast.success("Drive started successfully!");
      onNext();

    } catch (error) {
      console.error('Error starting drive:', error);
      toast.error("Failed to start drive. Please try again.");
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
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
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
      <div className="success-container" >
        {/* Success Icon */}
        <div className="success-icon" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '20px',paddingTop: '20px'}}>
          <svg width="80" height="80" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="30" stroke="#00B341" strokeWidth="4"/>
            <path d="M20 32L28 40L44 24" stroke="#00B341" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Success Message */}
        <div className="message-container" style={{textAlign: 'center', marginTop: '20px', fontSize: '16px', fontWeight: 'bold', }}>
          <h2>Vehicle Check-in Complete!</h2>
          <p className="instruction" style={{marginTop: '10px',marginBottom: '20px', fontSize: '14px', fontWeight: 'normal', color: '#666666'}}>
            You have successfully checked in and completed the vehicle inspection
          </p>
        </div>

        {/* Navigation Buttons */}
       
      </div>
      <div className="next-button-container">
          <div className="accept-button-container">
           
            <button 
              className="accept-button" 
              onClick={handleStartDrive}
              disabled={isLoading}
            >
              {isLoading ? "Getting Location..." : "Start to Drive Location"}
            </button>
          </div>
        </div>
    </div>
  );
};

export default CheckInSuccess;