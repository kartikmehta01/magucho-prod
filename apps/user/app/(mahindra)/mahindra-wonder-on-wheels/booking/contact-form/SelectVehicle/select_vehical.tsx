import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import {
  AiOutlinePlus,
  AiOutlineMinus,
  AiOutlineLoading3Quarters,
} from "react-icons/ai";
import car1 from "../../../../../../assets/be_6_car.png";
import car2 from "../../../../../../assets/11.png";
import styles from "./select_vehical.module.scss";
import { useState, useEffect } from "react";
import { useAppContext } from "provider/StoreProvider";
import { validateInviteCode } from "../../../service";
import { useRouter } from "next/navigation";
import CustomButton from "../../../Home/AnimatedButton/Button";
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

const SelectVehicle = ({ onNext, onPrev, preSelectedVehicle }: { onNext: any; onPrev: any, preSelectedVehicle?: Set<string> }) => {
  const [data, setData] = useState<any>(null);
  const router = useRouter();
  const [selectedVehicles, setSelectedVehicles] = useState<Set<string>>(
    preSelectedVehicle ?? new Set()
  );
  const { campaignCode, setCampaignCode, vehicles, setVehicles } = useAppContext();
  const [errorMessage, setErrorMessage] = useState<string>("");
  console.log("preSelectedVehicle", preSelectedVehicle);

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
          router.push("/mahindra-wonder-on-wheels");
          setCampaignCode(null);
        }
      }
    };
    if(!preSelectedVehicle){
      checkInviteCode();
    }
  }, [campaignCode]);

  useEffect(() => {
    const locationData =
      typeof window !== "undefined"
        ? localStorage.getItem("locationData")
        : null;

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
              (product: any) => product.slug === "be-6e"
            )?.id,
            slug: "be-6e",
            name: fetchedData.data.find(
              (product: any) => product.slug === "be-6e"
            )
              ? "BE 6"
              : fetchedData.data.find(
                  (product: any) => product.slug === "be-6e"
                )?.name,
            image: car1.src,
            range: "Up to 440 mi",
            description:
              "A racing inspired bold design complemented seamlessly by multi-sensory experiences",
            count: 1,
            projectedRangeText: "PROJECTED RANGE",
          },
          {
            productId: fetchedData.data.find(
              (product: any) => product.slug === "xev-9e"
            )?.id,
            slug: "xev-9e",
            name: fetchedData.data.find(
              (product: any) => product.slug === "xev-9e"
            )
              ? "XEV 9e"
              : fetchedData.data.find(
                  (product: any) => product.slug === "xev-9e"
                )?.name,
            image: car2.src,
            range: "Up to 340 mi",
            description:
              "Strengths of an authentic SUV with the aerodynamic silhouette of a coupé.",
            count: 1,
            projectedRangeText: "PROJECTED RANGE",
          },
        ]);
        console.log(fetchedData.data);
      }
    };

    fetchDataAsync();
  }, []);

  const handleVehicleSelect = (slug: string) => {
    setSelectedVehicles((prevSelected) => {
      const newSelected = new Set(prevSelected);
      if (newSelected.has(slug)) {
        newSelected.delete(slug); // Unselect the vehicle if it's already selected
      } else {
        newSelected.add(slug); // Add the vehicle to the selection
      }
      return newSelected;
    });
    setErrorMessage("");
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
        name: data?.data.find((product: any) => product.slug === slug)?.name,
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
          <h1>Select an eSUV for your experience</h1>
          <p>
          You can choose either the BE 6 or XEV 9e or both
          </p>
        </div>

        {/* here are the cars */}
        <div className={styles.carsContainer}>
          {vehicles.length === 0 && (
            <div className={styles.loader}>
              <AiOutlineLoading3Quarters className={styles.spinner} />
            </div>
          )}
          <div className={styles.cars}>
            {vehicles.map((vehicle) => {
              //console.log("Rendering vehicle:", vehicle);
              return (
                <div
                  key={vehicle.slug}
                  className={`${styles.car1} ${
                    selectedVehicles.has(vehicle.slug) ? styles.reserved : ""
                  }`}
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
                      </div>
                      <div
                        className={`${styles.button} ${selectedVehicles.has(vehicle.slug) ? styles.reserved : ""}`}
                      >
                        {selectedVehicles.has(vehicle.slug) ? (
                          <div>RESERVED</div>
                        ) : (
                          <div>
                            RESERVE <IoIosArrowForward />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={`${styles.button2} ${selectedVehicles.has(vehicle.slug) ? styles.reserved : ""}`}
                  >
                    {selectedVehicles.has(vehicle.slug) ? (
                      <div>RESERVED</div>
                    ) : (
                      <div>
                        RESERVE <IoIosArrowForward />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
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
        {/* <div className={styles.nextButton} onClick={handleNext}>
          <h1 style={{ margin: "0px", fontSize: "16px" }}>Next</h1>
          <IoIosArrowForward />
        </div> */}

        <CustomButton text="Next" onClick={handleNext} />
      </div>
    </div>
  );
};

export default SelectVehicle;
