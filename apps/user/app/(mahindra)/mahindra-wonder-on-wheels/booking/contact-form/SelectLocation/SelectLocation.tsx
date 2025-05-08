"use client";
import React, { useState } from "react";
import styles from "./SelectLocation.module.scss";
import { IoIosArrowBack } from "react-icons/io";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { useAppContext } from "provider/StoreProvider";
import {
  addToWaitlist,
  validatePincode,
} from "../../../service";
import CustomButton from "../../../Home/AnimatedButton/Button";
import { IoPencil } from "react-icons/io5";
import { IoLocationOutline } from "react-icons/io5";

// Default Bengaluru coordinates
const defaultLocation = {
  lat: 12.9716,
  lng: 77.5946,
};

// Predefined locations for testing
const predefinedLocations = [
  {
    name: "Bengaluru Central",
    formatted_address: "MG Road, Bengaluru, Karnataka 560001",
    address_components: [
      { long_name: "Bengaluru", types: ["locality"] },
      { long_name: "Karnataka", types: ["administrative_area_level_1"] },
      { long_name: "India", types: ["country"] },
      { long_name: "560001", types: ["postal_code"] }
    ],
    lat: 12.9716,
    lng: 77.5946
  },
  {
    name: "Whitefield",
    formatted_address: "Whitefield, Bengaluru, Karnataka 560066",
    address_components: [
      { long_name: "Bengaluru", types: ["locality"] },
      { long_name: "Karnataka", types: ["administrative_area_level_1"] },
      { long_name: "India", types: ["country"] },
      { long_name: "560066", types: ["postal_code"] }
    ],
    lat: 12.9698,
    lng: 77.7500
  },
  {
    name: "Electronic City",
    formatted_address: "Electronic City, Bengaluru, Karnataka 560100",
    address_components: [
      { long_name: "Bengaluru", types: ["locality"] },
      { long_name: "Karnataka", types: ["administrative_area_level_1"] },
      { long_name: "India", types: ["country"] },
      { long_name: "560100", types: ["postal_code"] }
    ],
    lat: 12.8399,
    lng: 77.6770
  },
  {
    name: "Koramangala",
    formatted_address: "Koramangala, Bengaluru, Karnataka 560034",
    address_components: [
      { long_name: "Bengaluru", types: ["locality"] },
      { long_name: "Karnataka", types: ["administrative_area_level_1"] },
      { long_name: "India", types: ["country"] },
      { long_name: "560034", types: ["postal_code"] }
    ],
    lat: 12.9279,
    lng: 77.6271
  },
  {
    name: "Indiranagar",
    formatted_address: "Indiranagar, Bengaluru, Karnataka 560038",
    address_components: [
      { long_name: "Bengaluru", types: ["locality"] },
      { long_name: "Karnataka", types: ["administrative_area_level_1"] },
      { long_name: "India", types: ["country"] },
      { long_name: "560038", types: ["postal_code"] }
    ],
    lat: 12.9784,
    lng: 77.6408
  }
];

const SelectLocation = ({ onNext, onPrev }: { onNext: any; onPrev: any }) => {
  const { campaignCode, setCampaignCode } = useAppContext();
  const [selectedLocation, setSelectedLocation] = useState(defaultLocation);
  const [addressInput, setAddressInput] = useState("");
  const [selectedAddress, setSelectedAddress] = useState<any>(null);
  const [showPredefinedLocations, setShowPredefinedLocations] = useState(false);
  const [filteredLocations, setFilteredLocations] = useState(predefinedLocations);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [selectedPincode, setSelectedPincode] = useState("");
  const [additionalDetails, setAdditionalDetails] = useState({
    doorNo: "",
    area: "",
  });
  
  // Handle address search
  const handleAddressSearch = () => {
    if (!addressInput.trim()) {
      setFilteredLocations(predefinedLocations);
      setShowPredefinedLocations(true);
      return;
    }
    
    const searchTerm = addressInput.toLowerCase();
    const filtered = predefinedLocations.filter(location => 
      location.name.toLowerCase().includes(searchTerm) || 
      location.formatted_address.toLowerCase().includes(searchTerm)
    );
    
    setFilteredLocations(filtered);
    setShowPredefinedLocations(true);
  };
  
  // Handle selecting a predefined location
  const handleSelectLocation = (location: any) => {
    setSelectedAddress(location);
    setSelectedLocation({ lat: location.lat, lng: location.lng });
    setShowPredefinedLocations(false);
    setAddressInput(location.formatted_address);
  };
  
  // Handle using current location
  const handleLocateMe = () => {
    toast.info("Getting your location...");
    
    // Simulate geolocation with a slight delay
    setTimeout(() => {
      // Use a random predefined location to simulate location finding
      const randomIndex = Math.floor(Math.random() * predefinedLocations.length);
      const randomLocation = predefinedLocations[randomIndex];
      
      setSelectedLocation({ lat: randomLocation.lat, lng: randomLocation.lng });
      setSelectedAddress({
        ...randomLocation,
        formatted_address: `${randomLocation.name} (Current Location)`
      });
      
      setAddressInput(randomLocation.formatted_address);
      toast.success("Location found!");
    }, 1500);
  };
  
  // Handle joining waitlist
  const handleWaitlist = async () => {
    const formData = localStorage.getItem("FormData");
    const parsedFormData = formData ? JSON.parse(formData) : null;
    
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
  
  // Handle form submission
  const handleSubmit = async (selectedAddress: any) => {
    setLoading(true);
    
    // Extract address components
    let city = "", state = "", country = "", pin_code = "";
    
    selectedAddress.address_components?.forEach((component: any) => {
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
    
    setSelectedPincode(pin_code);
    
    try {
      const pincodeValidation = await validatePincode(pin_code, campaignCode!);
      if (pincodeValidation.success) {
        setLoading(false);
        onNext("locationData", {
          city,
          country,
          state,
          address: selectedAddress?.formatted_address,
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
    } catch (error) {
      setLoading(false);
      setErrorMessage("An error occurred while validating the pincode");
    }
  };

  // Custom map visualization that uses no external resources
  const CustomMapVisualization = () => {
    if (!selectedAddress) {
      return (
        <div className={styles.emptyMapState}>
          <IoLocationOutline size={40} />
          <p>Select a location to see it on the map</p>
        </div>
      );
    }
    
    return (
      <div className={styles.customMapContainer}>
        <div className={styles.customMapHeader}>
          <h3>{selectedAddress.name}</h3>
          <p>{selectedAddress.formatted_address}</p>
        </div>
        <div className={styles.customMapVisualization}>
          {/* Simple grid to represent a map */}
          <div className={styles.mapGrid}>
            {Array(9).fill(0).map((_, i) => (
              <div 
                key={i} 
                className={`${styles.mapGridCell} ${i === 4 ? styles.centerCell : ''}`}
              >
                {i === 4 && (
                  <div className={styles.locationMarker}>
                    <div className={styles.locationPin}>
                      <div className={styles.locationPinHead}></div>
                      <div className={styles.locationPinTail}></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className={styles.customMapFooter}>
          <p>Lat: {selectedLocation.lat.toFixed(4)}, Lng: {selectedLocation.lng.toFixed(4)}</p>
        </div>
      </div>
    );
  };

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
              {!selectedAddress ? (
                <div>
                  <div className={styles.searchContainer}>
                    <input
                      type="text"
                      placeholder="Search your address"
                      className={styles.searchBox}
                      value={addressInput}
                      onChange={(e) => {
                        setAddressInput(e.target.value);
                        if (e.target.value) {
                          const searchTerm = e.target.value.toLowerCase();
                          const filtered = predefinedLocations.filter(location => 
                            location.name.toLowerCase().includes(searchTerm) || 
                            location.formatted_address.toLowerCase().includes(searchTerm)
                          );
                          setFilteredLocations(filtered);
                          setShowPredefinedLocations(true);
                        } else {
                          setFilteredLocations(predefinedLocations);
                        }
                      }}
                    />
                    <button 
                      onClick={handleAddressSearch}
                      className={styles.searchButton}
                    >
                      Search
                    </button>
                  </div>
                  
                  {showPredefinedLocations && (
                    <div className={styles.locationResults}>
                      <p className={styles.locationsHeader}>
                        {filteredLocations.length > 0 ? 'Suggested locations:' : 'No locations found'}
                      </p>
                      {filteredLocations.map((location, index) => (
                        <div 
                          key={index} 
                          className={styles.locationItem}
                          onClick={() => handleSelectLocation(location)}
                        >
                          <p className={styles.locationName}>{location.name}</p>
                          <p className={styles.locationAddress}>{location.formatted_address}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className={styles.infoText}>
                    <p>Enter your address and click search</p>
                    <p>Or use "Locate Me" to find your current location</p>
                  </div>
                </div>
              ) : (
                <div className={styles.AddressDisplay}>
                  <p>{selectedAddress?.formatted_address}</p>
                  <div
                    onClick={() => {
                      setSelectedAddress(null);
                      setAddressInput("");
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
                          setAdditionalDetails((prev) => ({
                            ...prev,
                            doorNo: value.replace(/[^a-zA-Z0-9-/,.\s]/g, ""),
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
                          setAdditionalDetails((prev) => ({
                            ...prev,
                            area: value.replace(/[^a-zA-Z0-9-/,.\s]/g, ""),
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
              
              <div className={styles.buttonContainer}>
                <button 
                  className={styles.locateMeButton}
                  onClick={handleLocateMe}
                >
                  Locate Me
                </button>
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
          </div>

          <div className={styles.mapContainer}>
            <div className={styles.staticMap}>
              <CustomMapVisualization />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectLocation;
