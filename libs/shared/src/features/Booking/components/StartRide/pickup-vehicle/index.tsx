"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";
import "./index.scss";
import { useSearchParams } from "next/navigation";
import { useCheckinMutation } from "@/service/driveExperienceApi";
import Modal from "react-bootstrap/esm/Modal";
import Button from "react-bootstrap/esm/Button";
import next from "next";
type PickupVehicleProps = {
  onNext: () => void;
  onBack: () => void;
}

interface LocationData {
  coordinates: {
    lat: number;
    lng: number;
  };
  timestamp: string;
}

const PickupVehicle: React.FC<PickupVehicleProps> = ({ onNext, onBack , }) => {
  const [locationData, setLocationData] = useState<LocationData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const params = useSearchParams();
  const bookingNumber = params.get("bookingNumber");
  
  const [checkin] = useCheckinMutation();
  const [showModal, setShowModal] = useState(false);

  const handleNext = () => {
   
    onNext();
   
  };
  const handleCheckin = async (tryWithoutLocation = false) => {
    try {
      if (!navigator.geolocation || tryWithoutLocation) {
        setShowModal(true);
        return;
      }
      if(bookingNumber==null)return;

      // Try to get location
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const response = await checkin({
              bookingNumber: bookingNumber,
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            });


            if ('error' in response) {
              toast.error("Failed to checkin");
            } else {
         onNext();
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



  return (
    <>
    <Modal show={showModal} onHide={() => setShowModal(false)} centered>
    <Modal.Header closeButton>
      <Modal.Title>Location Unavailable</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      Would you like to proceed with pickup without location?
    </Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={() => setShowModal(false)}>
        Cancel
      </Button>
      <Button variant="primary" onClick={onNext}>
        Proceed
      </Button>
    </Modal.Footer>
  </Modal>
    <div className="pickup-vehicle-container">
      <h2>You've Arrived at the Pickup Point!</h2>
      <p className="instruction">
      Would you like to save this pickup location and the time you arrived?
      </p>

      {error && <p className="error-message">{error}</p>}
      <div className="next-button-container">
                <button
                    className="next-button"
                    onClick={(e) => {
                      e.preventDefault();
                      handleCheckin(false);
                    }}
                    disabled={isLoading}
                >
                    {isLoading ? 'Getting Location....' : 'Save & Next'}
                </button>
            </div>
      {/* <div className="button-container">
        <div className="navigation-buttons">
          <button className="back-btn" onClick={onBack}>
            Back
          </button>
          <button
            className="next-btn"
            onClick={handleNext}
            disabled={isLoading}
          >
            {isLoading ? "Getting Location..." : "Next"}
          </button>
        </div>
      </div> */}
    </div>
    </>
  );
};

export default PickupVehicle;