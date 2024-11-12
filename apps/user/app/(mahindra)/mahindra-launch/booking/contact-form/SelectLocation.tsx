import React, { useCallback, useRef, useState } from "react";
import {
  GoogleMap,
  Marker,
  useLoadScript,
  Autocomplete,
} from "@react-google-maps/api";
import styles from "./SelectLocation.module.scss";
import { IoIosArrowBack } from "react-icons/io";
import { darkModeStyles } from "./mapsDarkStyles";

const libraries: "places"[] = ["places"]; // Specify the libraries array

const mapContainerStyle = {
  width: "100%",
  height: "400px",
};

const center = {
  lat: 37.7749, // Example: latitude for San Francisco
  lng: -122.4194, // Example: longitude for San Francisco
};

const SelectLocation = ({ onNext, onPrev }: { onNext: any; onPrev: any }) => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: process.env
      .NEXT_PUBLIC_ADDRESS_AUTO_COMPLETE_APIKEY as string, // Replace with your actual API key
    libraries, // Include the 'places' library
  });

  const [selectedLocation, setSelectedLocation] = useState(center);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  const onPlaceChanged = () => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();
      console.log("Place selected:", place);
      if (place.geometry && place.geometry.location) {
        const newLocation = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
        };
        setSelectedLocation(newLocation);
        console.log("New location set:", newLocation);
      } else {
        console.error("No geometry found for the place");
      }
    } else {
      console.error("Autocomplete ref not loaded");
    }
  };

  const handleMapClick = useCallback((event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      const newLocation = {
        lat: event.latLng.lat(),
        lng: event.latLng.lng(),
      };
      setSelectedLocation(newLocation);
      console.log("Selected Location from map click:", newLocation);
    }
  }, []);

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading...</div>;

  return (
    <div className={styles.mainDiv}>
      <div className={styles.container}>
        <div className={styles.backButton} onClick={onPrev}>
          <IoIosArrowBack />
        </div>

        <div className={styles.title}>
          <h1>Select location</h1>
        </div>

        <div className={styles.selectLocationContainer}>
          <div className={styles.selectLocation}>
            <div className={styles.selectedLocation}>
              36/5, Hustlehub Tech Park, Somasundarapalya Main Rd, adj 27th Main
              Road, ITI Layout, Sector 2, HSR Layout, HaralukunteVillage,
              Bengaluru, Karnataka 560102
            </div>

            <div className={styles.selectedLocation}>
              36/5, Hustlehub Tech Park, Somasundarapalya Main Rd, adj 27th Main
              Road, ITI Layout, Sector 2, HSR Layout, HaralukunteVillage,
              Bengaluru, Karnataka 560102
            </div>

            <button className={styles.submitButton} type="submit">
              CONFIR & PROCEED
            </button>
          </div>
          <div className={styles.mapContainer}>
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={selectedLocation}
              zoom={10}
              onClick={handleMapClick}
              options={{
                mapTypeControl: false,
                zoomControl: false, // Remove the plus minus icons for zoom
                styles: darkModeStyles,
              }}
            >
              {/* Locate Me button positioned inside the map */}
              <button
                className={styles.locateMeButton}
                onClick={() => {
                  if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(
                      (position) => {
                        const newLocation = {
                          lat: position.coords.latitude,
                          lng: position.coords.longitude,
                        };
                        setSelectedLocation(newLocation);
                        console.log("User located at:", newLocation);
                      },
                      (error) => {
                        console.error("Error locating user:", error);
                      }
                    );
                  } else {
                    console.error(
                      "Geolocation is not supported by this browser."
                    );
                  }
                }}
              >
                📍
              </button>

              {/* Search bar positioned inside the map */}
              <div className={styles.searchBarContainer}>
                <Autocomplete
                  onLoad={(autocomplete) => {
                    autocompleteRef.current = autocomplete;
                    console.log("Autocomplete loaded:", autocomplete);
                  }}
                  onPlaceChanged={onPlaceChanged}
                >
                  <input
                    type="text"
                    placeholder="Search for a location"
                    className={styles.searchBox}
                  />
                </Autocomplete>
              </div>

              <Marker position={selectedLocation} />
            </GoogleMap>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectLocation;
