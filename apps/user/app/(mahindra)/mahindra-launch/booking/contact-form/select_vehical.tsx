import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import {
  AiOutlinePlus,
  AiOutlineMinus,
  AiOutlineLoading3Quarters,
} from "react-icons/ai";
import car1 from "../../../../../assets/18.png";
import car2 from "../../../../../assets/11.png";
import styles from "./select_vehical.module.scss";
import { useState, useEffect } from "react";
import { useAppContext } from "provider/StoreProvider";
import { validateInviteCode } from "../../service";
import { useRouter } from "next/navigation";
interface Vehicle {
  productId: string;
  slug: string;
  name: string;
  image: string;
  range: string;
  description: string;
  count: number;
  projectedRangeText: string;
}

const SelectVehicle = ({ onNext, onPrev }: { onNext: any; onPrev: any }) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [data, setData] = useState<any>(null);
  const router = useRouter();
  const [selectedVehicles, setSelectedVehicles] = useState<Set<string>>(
    new Set()
  );
  const { campaignCode, setCampaignCode } = useAppContext();
  const [errorMessage, setErrorMessage] = useState<string>("");

  const fetchData = async (
    campainCode: string | null,
    pincode: string | undefined
  ) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/product-experiences/campaign/${campainCode}/products?pincode=${pincode}`
      );
      const data = await response.json();
      // console.log(data);
      return data;
    } catch (error) {
      console.error("Error fetching data:", error);
      return null;
    }
  };


  useEffect(() => {
    const checkInviteCode = async () => {
      if (campaignCode) {
        const inviteCodeValidation = await validateInviteCode(campaignCode!);
        if (!inviteCodeValidation) {
          alert("Invite code expired, please try again");
          router.push("/mahindra-launch");
          setCampaignCode(null);
        }
      }
    };
    checkInviteCode();
  }, [campaignCode]);

  useEffect(() => {
    const locationData =
      typeof window !== "undefined" ? localStorage.getItem("locationData") : null;

    const parsedLocationData = locationData ? JSON.parse(locationData) : null;
    console.log("parsedLocationData", parsedLocationData);
    console.log("campainCode", campaignCode);

    const fetchDataAsync = async () => {
      const fetchedData = await fetchData(
        campaignCode,
        parsedLocationData?.pincode
      );
      setData(fetchedData);
      if (fetchedData && fetchedData.data) {
        setVehicles([
          {
            productId: fetchedData.data.find(
              (product: any) => product.slug === "be-05"
            )?.id,
            slug: "be-05",
            name:
              fetchedData.data.find((product: any) => product.slug === "be-05")
                ?.name || "BE.05",
            image: car1.src,
            range: "Up to 440 mi",
            description: "For those who live to break boundaries",
            count: 1,
            projectedRangeText: "PROJECTED RANGE",
          },
          {
            productId: fetchedData.data.find(
              (product: any) => product.slug === "xuv-e9"
            )?.id,
            slug: "xuv-e9",
            name:
              fetchedData.data.find((product: any) => product.slug === "xuv-e9")
                ?.name || "XUV.e9",
            image: car2.src,
            range: "Up to 340 mi",
            description: "For those who live to break boundaries",
            count: 1,
            projectedRangeText: "PROJECTED RANGE",
          },
        ]);
      }
    };

    fetchDataAsync();
  }, []);

  const handleVehicleSelect = (slug: string) => {
    setSelectedVehicles((prevSelected) => {
      const newSelected = new Set(prevSelected);
      if (newSelected.has(slug)) {
        newSelected.delete(slug);
      } else {
        newSelected.add(slug);
      }
      return newSelected;
    });

    setVehicles(
      vehicles.map((vehicle) => {
        if (vehicle.slug === slug) {
          return { ...vehicle, count: 1 };
        }
        return vehicle;
      })
    );
  };

  const handleNext = () => {
    if (selectedVehicles.size === 0) {
      setErrorMessage("Please select at least one vehicle.");
      return;
    }

    setErrorMessage("");
    const selectedVehicleData = Array.from(selectedVehicles).map((slug) => {
      const vehicle = vehicles.find((v) => v.slug === slug);
      return {
        id: vehicle?.productId,
        name: vehicle?.name,
        count: 1,
      };
    });
    // console.log(selectedVehicleData);
    // Check if data is already present in localStorage
    const existingData = localStorage.getItem("selectedVehicles");
    if (existingData) {
      localStorage.removeItem("selectedVehicles");
    }

    localStorage.setItem(
      "selectedVehicles",
      JSON.stringify(selectedVehicleData)
    );
    onNext("vehiclesData", selectedVehicleData);
  };

  return (
    <div className={styles.mainDiv}>
      <div className={styles.container}>
        {/* back button */}
        <div className={styles.backButton} onClick={onPrev}>
          <IoIosArrowBack />
        </div>

        {/* title of the page */}
        <div className={styles.title}>
          <h1>Select the vehicles you want to test drive</h1>
          <p>
            Choose your preferred models and book multiple test drives. Share
            this exclusive experience with your friends and family, so they can
            feel the excitement too!
          </p>
        </div>

        {/* here are the cars */}
        <div className={styles.carsContainer}>
          {vehicles.length === 0 && (
            <div className={styles.loader}>
              <AiOutlineLoading3Quarters className={styles.spinner} />
            </div>
          )}
          {vehicles.map((vehicle) => {
            //console.log("Rendering vehicle:", vehicle);
            return (
              <div
                key={vehicle.slug}
                className={styles.car1}
                style={{
                  border: selectedVehicles.has(vehicle.slug)
                    ? "1px solid rgba(168, 37, 25, 1)"
                    : "0.3px solid rgba(140, 155, 169, 1)",
                }}
                onClick={() => handleVehicleSelect(vehicle.slug)}
              >
                <div className={styles.car_container}>
                  <div className={styles.car_image_container}>
                    <img
                      src={vehicle.image}
                      alt="car"
                      className={styles.car_image}
                    />
                  </div>

                  <div className={styles.car_text}>
                    <div className={styles.car_text_top}>
                      <h1>{vehicle.name}</h1>
                      <p>{vehicle.description}</p>
                      <p style={{ color: "#808080" }}>
                        {vehicle.projectedRangeText}
                      </p>
                      <h1>{vehicle.range}</h1>
                    </div>

                    <div className={styles.button}>
                      {selectedVehicles.has(vehicle.slug) ? (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleVehicleSelect(vehicle.slug);
                            }}
                            style={{
                              background: "none",
                              border: "none",
                              color: "white",
                              cursor: "pointer",
                            }}
                          >
                            <AiOutlineMinus />
                          </button>
                          <span>{vehicle.count}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            style={{
                              background: "none",
                              border: "none",
                              color: "white",
                              cursor: "not-allowed",
                            }}
                          >
                            <AiOutlinePlus />
                          </button>
                        </>
                      ) : (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "100%",
                          }}
                        >
                          {" "}
                          RESERVE{" "}
                          <IoIosArrowForward
                            style={{
                              marginLeft: "0.5rem",
                              marginTop: "-0.2rem",
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className={styles.button2}>
                  {selectedVehicles.has(vehicle.slug) ? (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleVehicleSelect(vehicle.slug);
                        }}
                        style={{
                          background: "none",
                          border: "none",
                          color: "white",
                          cursor: "not-allowed",
                        }}
                      >
                        <AiOutlineMinus />
                      </button>
                      <span>{vehicle.count}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        style={{
                          background: "none",
                          border: "none",
                          color: "white",
                          cursor: "not-allowed",
                        }}
                      >
                        <AiOutlinePlus />
                      </button>
                    </>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "100%",
                      }}
                    >
                      {" "}
                      RESERVE{" "}
                      <IoIosArrowForward
                        style={{
                          marginLeft: "0.5rem",
                          marginTop: "-0.2rem",
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {/* Add error message above next button */}
        {errorMessage && (
          <div
            style={{
              color: "#a92518",
              textAlign: "left",
              marginBottom: "1rem",
              fontSize: "1rem",
              paddingLeft: "1rem",
              paddingTop: "1rem",
            }}
          >
            {errorMessage}
          </div>
        )}
        {errorMessage === "" && (
          // keep space for error message
          <div style={{ height: "1rem" }}></div>
        )}
        {/* Next button */}
        <div className={styles.nextButton} onClick={handleNext}>
          <h1 style={{ margin: "0px", fontSize: "16px" }}>Next</h1>
          <IoIosArrowForward />
        </div>
      </div>
    </div>
  );
};

export default SelectVehicle;
