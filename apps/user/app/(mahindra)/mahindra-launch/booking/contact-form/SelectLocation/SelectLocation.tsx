"use client";
import React, { useCallback, useRef, useState, useEffect } from "react";
import {
  GoogleMap,
  useLoadScript,
  Autocomplete,
} from "@react-google-maps/api";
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
import { addToWaitlist, completeBooking, validatePincode } from "../../../service";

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

  const onPlaceChanged = () => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();
      if (place.geometry && place.geometry.location) {
        const newLocation = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
        };

        setSelectedLocation(newLocation);
        setZoom(18);

        if (mapRef.current) {
          mapRef.current.panTo(newLocation);
          mapRef.current.setZoom(18);
        }

        fetchNearbyPlaces(newLocation);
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

  const handleMapIdle = useCallback(() => {
    if (mapRef.current) {
      const center = mapRef.current.getCenter();
      if (center) {
        const newLocation = {
          lat: center.lat(),
          lng: center.lng(),
        };
        setSelectedLocation(newLocation);
        debouncedFetchPlaces(newLocation);
      }
    }
  }, [debouncedFetchPlaces]);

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
      parsedFormData.name,
      parsedFormData.email,
      parsedFormData.mobilePrimary,
      parsedFormData.pincode
    );
    if (waitlistResponse.success) {
      router.push("/mahindra-launch/booking/contact-form/waitlist");
    }
  };


  const handleSubmit = async (
    selectedAddress: google.maps.places.PlaceResult
  ) => {

    // Get form data from localStorage
    const formData = localStorage.getItem("FormData");
    const parsedFormData = formData ? JSON.parse(formData) : null;

    // Get selected slots from localStorage (assuming it's stored there)
    const selectedSlotsData = localStorage.getItem("selectedSlots");
    const parsedSlots = selectedSlotsData
      ? JSON.parse(selectedSlotsData)
      : null;

    if (!parsedFormData || !campaignCode || !parsedSlots) {
      setErrorMessage("Missing required data");
      return;
    }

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

    const pincodeValidation = await validatePincode(
      pin_code,
      campaignCode!
    );
    if (pincodeValidation.success) {
      setLoading(false);
      onNext({
        locationData: {
          city,
          country,
          state,
          address: selectedAddress.formatted_address,
          pincode: pin_code,
          latitude: selectedLocation.lat,
          longitude: selectedLocation.lng,
        }
      });
      return;
    } else {
      setLoading(false);
      setErrorMessage(pincodeValidation.message);
      return;
    }

    // // if (
    // //   pin_code !== parsedFormData.pincode &&
    // //   !selectedAddress?.formatted_address?.includes(parsedFormData.pincode)
    // // ) {
    // //   setErrorMessage(
    // //     "Selected address doesn’t match the PIN code provided on ‘Contact info’, at the start of booking"
    // //   );
    // //   return;
    // // }

    // const payload = {
    //   experienceAndQuantity: parsedSlots.map((slot: any) => ({
    //     productExperienceId: slot.productExperienceId,
    //     productId: slot.productId,
    //     quantity: slot.quantity,
    //     scheduleId: slot.scheduleId,
    //     slotId: slot.slotId,
    //   })),
    //   isMultiDay: parsedSlots[0].isMultiDay,
    //   slotType: parsedSlots[0].slotType,
    //   scheduledFrom: parsedSlots[0].start,
    //   scheduledTo: parsedSlots[0].end,
    //   userDetails: {
    //     firstName: parsedFormData.name,
    //     email: parsedFormData.email,
    //     phone: parsedFormData.mobilePrimary,
    //     pincode: parsedFormData.pincode,
    //     alternatePhone: parsedFormData.mobileSecondary || undefined,
    //   },
    //   deliveryLocation: {
    //     city,
    //     country,
    //     state,
    //     address: selectedAddress.formatted_address,
    //     pincode: parsedFormData.pincode,
    //     latitude: selectedLocation.lat,
    //     longitude: selectedLocation.lng,
    //   },
    //   userFormIdForInterestInProductExperience: "form-id-123", // You might want to generate this dynamically
    //   campaignCode,
    // };

    // // setLoading(true);
    // try {
    //   // const response = await completeBooking(payload);

    //   // const response = await fetch(
    //   //   `${process.env.NEXT_PUBLIC_API_BASE_URL}/order/product-experience-booking`,
    //   //   {
    //   //     method: "POST",
    //   //     headers: {
    //   //       "Content-Type": "application/json",
    //   //     },
    //   //     body: JSON.stringify(payload),
    //   //   }
    //   // );

    //   // if (!response.ok) {
    //   //   console.log("response", response);
    //   //   if (response.status === 404) {
    //   //     const data = await response.json();
    //   //     if (data.message.includes("slot")) {
    //   //       setErrorMessage(data.message);
    //   //     } else {
    //   //       alert("Invite code expired, please try again");
    //   //       setCampaignCode(null);
    //   //       router.push("/mahindra-launch");
    //   //       setErrorMessage("Booking failed, please try again");
    //   //     }
    //   //   } else {
    //   //     alert("Invite code expired, please try again");
    //   //     setCampaignCode(null);
    //   //     router.push("/mahindra-launch");
    //   //     setErrorMessage("Booking failed, please try again");
    //   //   }
    //   //   throw new Error("Booking failed");
    //   // }
    //   // else {
    //   //   setErrorMessage("");
    //   // }

    //   // const data = await response.json();
    //   // console.log("Booking successful:", data);

    //   // router.push(
    //   //   "/mahindra-launch/booking/contact-form/booking-confirmed?bookingNo=" +
    //   //     response.bookingNumber
    //   // );
    //   onNext(response);
    // } catch (error) {
    //   console.error("Error making booking:", error);
    //   toast.error("Something went wrong while booking, please try again");
    // } finally {
    //   setLoading(false);
    // }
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
          <h1>Select location</h1>
        </div>

        <p className={styles.subheading}>
          Please select the preferred location for the drive
        </p>

        <div className={styles.selectLocationContainer}>
          <div className={styles.selectLocation}>
            <div className={styles.mapListArea}>
              {isLoadingLocations ? (
                <div className={styles.noLocations}>
                  Loading nearby locations...
                </div>
              ) : nearbyAddresses.length > 0 ? (
                nearbyAddresses.map((place, index) => (
                  <div
                    key={index}
                    className={`${styles.selectedLocation} ${selectedAddress === place ? styles.selected : ""}`}
                    onClick={() => setSelectedAddress(place)}
                  >
                    <div className={styles.addressText}>
                      <div className={styles.primaryText}>
                        {place.formatted_address?.split(",")[0]}
                      </div>
                      <div className={styles.secondaryText}>
                        {place.formatted_address?.split(",").slice(1).join(",")}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className={styles.noLocations}>
                  No addresses found in this area. Try moving the map or
                  searching for a specific location.
                </div>
              )}
            </div>

            <div>
            {errorMessage && (
                <div 
                  style={{ 
                    color: "#A92518", 
                    paddingBottom: "10px",
                    fontSize: "12px"
                  }}
                >
                  {errorMessage === "This pincode is not serviceable" ? (
                    <div className={styles.waitlistContainer}>
                      Pin code unserviceable. Please try a different Pincode or{" "}
                      <span
                        style={{
                          color: "white",
                          textDecoration: "underline",
                          cursor: "pointer",
                        }}
                        onClick={handleWaitlist}
                      >
                        Click here to request for waitlisting.
                      </span>
                    </div>
                  ) : (
                    errorMessage
                  )}
                </div>
              )}
              <button
                className={styles.submitButton}
                type="submit"
                disabled={!selectedAddress || loading}
                onClick={() => {
                  if (selectedAddress && !loading) {
                    handleSubmit(selectedAddress);
                  }
                }}
              >
                {loading ? (
                  <AiOutlineLoading3Quarters className={styles.spinner} />
                ) : (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", gap: "3px" }}>
                    <h2>Next</h2> <IoIosArrowForward />
                  </div>
                )}
              </button>
            </div>
          </div>

          <div className={styles.mapContainer}>
            <div className={styles.centerMarker}>
              {/* <div className={styles.centerMarkerPin} /> */}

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
              }}
              onLoad={(map) => {
                mapRef.current = map;
              }}
              onIdle={handleMapIdle}
            >
              <button
                className={styles.locateMeButton}
                onClick={() => {
                  handleLocateMe();
                }}
              >
                <MdGpsFixed size={20} />
              </button>

              <div className={styles.searchBarContainer}>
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
                    placeholder="Search for a location or move the map"
                    className={styles.searchBox}
                  />
                </Autocomplete>
              </div>
            </GoogleMap>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectLocation;
