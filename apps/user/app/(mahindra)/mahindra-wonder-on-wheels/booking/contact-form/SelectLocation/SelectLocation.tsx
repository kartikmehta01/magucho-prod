"use client";
import React, { useCallback, useRef, useState, useEffect } from "react";
import { GoogleMap, useLoadScript, Autocomplete } from "@react-google-maps/api";
import styles from "./SelectLocation.module.scss";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { darkModeStyles } from "../mapsDarkStyles";
import { MdGpsFixed } from "react-icons/md";
import debounce from "lodash/debounce";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { useAppContext } from "provider/StoreProvider";
import mapPin from "../../../../../../assets/location_pin.png";
import {
  addToWaitlist,
  validatePincode,
} from "../../../service";
import CustomButton from "../../../Home/AnimatedButton/Button";
import { IoPencil } from "react-icons/io5";
import { display } from "html2canvas/dist/types/css/property-descriptors/display";

const libraries: ("places" | "geometry" | "drawing" | "visualization")[] = [
  "places",
];

const mapContainerStyle = {
  width: "100%",
  height: "400px",
};

const center = {
  lat: 19.076, // Example: latitude for Mumbai
  lng: 72.8777, // Example: longitude for Mumbai
};

const SelectLocation = ({ onNext, onPrev }: { onNext: any; onPrev: any }) => {
  const { campaignCode, setCampaignCode } = useAppContext();
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: process.env
      .NEXT_PUBLIC_ADDRESS_AUTO_COMPLETE_APIKEY as string, // Replace with your actual API key
    libraries, // Include the 'places' library
  });

  const [selectedLocation, setSelectedLocation] = useState(center);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const [nearbyAddresses, setNearbyAddresses] = useState<
    google.maps.places.PlaceResult[]
  >([]);
  const [isLoadingLocations, setIsLoadingLocations] = useState(true);
  const mapRef = useRef<google.maps.Map | null>(null);
  const [selectedAddress, setSelectedAddress] =
    useState<google.maps.places.PlaceResult | null>(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [zoom, setZoom] = useState(16);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [selectedPincode, setSelectedPincode] = useState("");
  const [specificAddress, setSpecificAddress] = useState("");
  const [additionalDetails, setAdditionalDetails] = useState({
    doorNo: "",
    area: "",
  });

  const onPlaceChanged = () => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();
      if (place.geometry && place.geometry.location) {
        const newLocation = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
        };

        setSelectedLocation(newLocation);
        console.log(selectedLocation);
        setZoom(18);

        if (mapRef.current) {
          mapRef.current.panTo(newLocation);
          mapRef.current.setZoom(18);
        }

        fetchNearbyPlaces(newLocation);
        fetchLocationForSpecificAddress(newLocation);
      }
    }
  };

  const fetchNearbyPlaces = useCallback(
    (location: { lat: number; lng: number }) => {
      if (!isLoaded) return;

      setIsLoadingLocations(true);
      const geocoder = new google.maps.Geocoder();

      geocoder.geocode(
        {
          location: new google.maps.LatLng(location.lat, location.lng),
        },
        (results, status) => {
          setIsLoadingLocations(false);
          if (status === "OK" && results) {
            const filteredResults = results
              .filter((result) => {
                const types = result.types || [];
                return (
                  (types.includes("street_address") ||
                    types.includes("premise") ||
                    types.includes("route") ||
                    types.includes("subpremise")) &&
                  !types.includes("postal_code")
                );
              })
              .map((result) => ({
                ...result,
                name: result.formatted_address?.split(",")[0],
                vicinity: result.formatted_address?.split(",")[0],
                formatted_address: result.formatted_address,
              }));

            setNearbyAddresses(filteredResults.slice(0, 5));
            setErrorMessage("");
            setSelectedAddress(null);
          } else {
            setNearbyAddresses([]);
            setSelectedAddress(null);
            setErrorMessage("");
          }
        }
      );
    },
    [isLoaded]
  );

  //Function to fetch the location for a specific address
  const fetchLocationForSpecificAddress = useCallback(
    (location: { lat: number; lng: number }) => {
      const geocoder = new google.maps.Geocoder();

      geocoder.geocode(
        {
          location: new google.maps.LatLng(location.lat, location.lng),
        },
        (results, status) => {
          if (status === "OK" && results) {
            setSelectedAddress(results[0]);
          }
        }
      );
    },
    [isLoaded]
  );

  const fetchNearbyPlacesWithGeocoder = useCallback(
    (location: { lat: number; lng: number }) => {
      if (!isLoaded) return;

      setIsLoadingLocations(true);
      const geocoder = new google.maps.Geocoder();

      geocoder.geocode(
        {
          location: new google.maps.LatLng(location.lat, location.lng),
        },
        (results, status) => {
          setIsLoadingLocations(false);
          setIsInitialLoad(false);

          if (status === "OK" && results) {
            const filteredResults = results
              .filter((result) => {
                const types = result.types || [];
                return (
                  (types.includes("street_address") ||
                    types.includes("premise") ||
                    types.includes("route")) &&
                  !types.includes("locality") &&
                  !types.includes("postal_code")
                );
              })
              .map((result) => ({
                ...result,
                vicinity: result.formatted_address?.split(",")[0],
                formatted_address: result.formatted_address,
              }));

            setNearbyAddresses(filteredResults.slice(0, 5));
          } else {
            setNearbyAddresses([]);
          }
        }
      );
    },
    [isLoaded]
  );

  const debouncedFetchPlaces = useCallback(
    debounce((location: { lat: number; lng: number }) => {
      fetchNearbyPlaces(location);
    }, 500),
    [fetchNearbyPlaces]
  );

  const handleLocateMe = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setSelectedLocation(newLocation);
          setZoom(18);

          if (mapRef.current) {
            mapRef.current.panTo(newLocation);
          }

          fetchNearbyPlaces(newLocation);
          fetchLocationForSpecificAddress(newLocation);
        },
        (error) => {
          console.error("Error locating user:", error);
        }
      );
    }
  }, [fetchNearbyPlaces]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setSelectedLocation(newLocation);
          setZoom(18);
          fetchNearbyPlaces(newLocation);
        },
        (error) => {
          console.error("Error locating user:", error);
          setIsLoadingLocations(false);
        }
      );
    } else {
      setIsLoadingLocations(false);
    }
  }, [fetchNearbyPlaces]);

  // Simplified bounds calculation (approximately 5km radius)
  const getSearchBounds = useCallback(() => {
    if (!selectedLocation) return undefined;

    return new google.maps.LatLngBounds(
      new google.maps.LatLng(
        selectedLocation.lat - 0.05,
        selectedLocation.lng - 0.05
      ),
      new google.maps.LatLng(
        selectedLocation.lat + 0.05,
        selectedLocation.lng + 0.05
      )
    );
  }, [selectedLocation]);

  const handleWaitlist = async () => {
    const formData = localStorage.getItem("FormData");
    const parsedFormData = formData ? JSON.parse(formData) : null;
    console.log("parsedFormData", parsedFormData);
    if (!parsedFormData) {
      setErrorMessage("Missing required data for waitlist");
      return;
    }
    const waitlistResponse = await addToWaitlist(
      parsedFormData.guestName,
      parsedFormData.guestEmail,
      parsedFormData.guestMobile,
      selectedPincode,
      parsedFormData.reserverMobile
    );
    if (waitlistResponse.success) {
      router.push("/mahindra-wonder-on-wheels/booking/contact-form/waitlist");
    }
  };

  const handleSubmit = async (
    selectedAddress: google.maps.places.PlaceResult
  ) => {
    setLoading(true);
    // Extract address components
    let city = "",
      state = "",
      country = "",
      pin_code = "";

    selectedAddress.address_components?.forEach((component) => {
      if (component.types.includes("locality")) {
        city = component.long_name;
      }
      if (component.types.includes("administrative_area_level_1")) {
        state = component.long_name;
      }
      if (component.types.includes("country")) {
        country = component.long_name;
      }
      if (component.types.includes("postal_code")) {
        pin_code = component.long_name;
      }
    });
    // Combine Google address with additional details
  // const combinedAddress = `${selectedAddress?.formatted_address}, ${additionalDetails.doorNo}, ${additionalDetails.area}`.trim();

    setSelectedPincode(pin_code);
    const pincodeValidation = await validatePincode(pin_code, campaignCode!);
    if (pincodeValidation.success) {
      setLoading(false);
      onNext("locationData", {
        city,
        country,
        state,
        address: selectedAddress?.formatted_address,
        // address:combinedAddress,
        pincode: pin_code,
        latitude: selectedLocation.lat,
        longitude: selectedLocation.lng,
        houseNumber: additionalDetails.doorNo,
        street: additionalDetails.area,
      });
      return;
    } else {
      setLoading(false);
      setErrorMessage(pincodeValidation.message);
      return;
    }
  };

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading...</div>;

  return (
    <div className={styles.mainDiv}>
      <div className={styles.container}>
        <div className={styles.backButton} onClick={onPrev}>
          <IoIosArrowBack />
        </div>

        <div className={styles.title}>
          <h1>Select pickup location</h1>
        </div>

        <p className={styles.subheading}>
          The eSUV will reach this address on the selected date and time
        </p>

        <div className={styles.selectLocationContainer}>
          <div className={styles.selectLocation}>
            <div className={styles.mapListArea}>
              <div className={styles.searchBarContainer}></div>

              {!selectedAddress ? (
                <div>
                  <Autocomplete
                    onLoad={(autocomplete) => {
                      autocompleteRef.current = autocomplete;
                      autocomplete.setOptions({
                        bounds: getSearchBounds(),
                        componentRestrictions: { country: "IN" },
                        fields: [
                          "address_components",
                          "geometry",
                          "name",
                          "formatted_address",
                        ],
                        strictBounds: false,
                        types: [],
                      });
                    }}
                    onPlaceChanged={onPlaceChanged}
                    className={styles.autocomplete}
                  >
                    <input
                      type="text"
                      placeholder="Search your address"
                      className={styles.searchBox}
                    />
                  </Autocomplete>
                </div>
              ) : (
                <div className={styles.AddressDisplay}>
                  <p>{selectedAddress?.formatted_address}</p>
                  <div
                    onClick={() => {
                      setSelectedAddress(null);
                    }}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      cursor: "pointer",
                      fontSize: "14px",
                      fontWeight: "900",
                      paddingBottom: "25px",
                      borderBottom: "1px solid #fff",
                    }}
                  >
                    <IoPencil />
                    CHANGE LOCATION
                  </div>
                  <p className={styles.additionalDetails}>Additional Details</p>
                  <form className={styles.additionalDetailsForm}>
                    <input
                      type="text"
                      placeholder="Flat no. / House no."
                      value={additionalDetails.doorNo}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value.length <= 20) {
                          // Limit length to 10 characters
                          setAdditionalDetails((prev) => ({
                            ...prev,
                            doorNo: value.replace(/[^a-zA-Z0-9-/,.\s]/g, ""), // Allow alphanumeric, hyphen, forward slash, comma, period, and spaces
                          }));
                        }
                      }}
                      required
                      maxLength={20}
                    />
                    <input
                      type="text"
                      placeholder="Apartment / Society / Landmark "
                      value={additionalDetails.area}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value.length <= 50) {
                          // Limit length to 50 characters
                          setAdditionalDetails((prev) => ({
                            ...prev,
                            area: value.replace(/[^a-zA-Z0-9-/,.\s]/g, ""), // Allow alphanumeric, basic punctuation and spaces
                          }));
                        }
                      }}
                      required
                      maxLength={50}
                    />
                  </form>
                </div>
              )}
            </div>

            <div>
              {errorMessage && (
                <div
                  style={{
                    color: "#A92518",
                    paddingBottom: "10px",
                    fontSize: "12px",
                  }}
                >
                  {errorMessage === "This pincode is not serviceable" ? (
                    <div className={styles.waitlistContainer}>
                      Pin code is currently not serviceable for this experience. Please try a different pincode or {" "}
                      <span
                        style={{
                          color: "white",
                          textDecoration: "underline",
                          cursor: "pointer",
                        }}
                        onClick={handleWaitlist}
                      >
                        click here to join the waitlist.
                      </span>
                    </div>
                  ) : (
                    errorMessage
                  )}
                </div>
              )}
              <CustomButton
                text="Next"
                onClick={() => {
                  if (selectedAddress && !loading) {
                    handleSubmit(selectedAddress);
                  }
                }}
                isLoading={loading}
                validation={!selectedAddress}
                validationMessage="Please select an address"
              />
            </div>
          </div>

          <div className={styles.mapContainer}>
            <div className={styles.centerMarker}>
              <img
                src={mapPin.src}
                alt="map-pin"
                className={styles.centerMarker}
              />
            </div>

            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={selectedLocation}
              zoom={zoom}
              options={{
                mapTypeControl: false,
                zoomControl: false,
                styles: darkModeStyles,
                fullscreenControl: false,
                streetViewControl: false,
                keyboardShortcuts: false,
                draggable: false, // Disabled map dragging
              }}
              onLoad={(map) => {
                mapRef.current = map;
              }}
            >
              <button
                className={styles.locateMeButton}
                onClick={() => {
                  handleLocateMe();
                }}
              >
                <MdGpsFixed size={20} />
              </button>
            </GoogleMap>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectLocation;
