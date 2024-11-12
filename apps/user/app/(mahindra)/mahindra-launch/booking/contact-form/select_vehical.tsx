import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import car1 from "../../../../../assets/selectCar1.png";
import car2 from "../../../../../assets/selectCar2.png";
import styles from "./select_vehical.module.scss";
import { useState, useEffect } from "react";

interface Vehicle {
  productId: string;
  slug: string;
  name: string;
  image: string;
  range: string;
  description: string;
  count: number;
}

const FormData = localStorage.getItem("FormData");
const campainCode = localStorage.getItem("campainCode");
const parsedFormData = FormData ? JSON.parse(FormData) : null;
console.log(parsedFormData);
console.log(campainCode);

//fetching products from the api
const fetchData = async (
  campainCode: string | null,
  pincode: string | undefined
) => {
  try {
    const response = await fetch(
      `http://localhost:3002/api/v1/product-experiences/campaign/${campainCode}/products?pincode=${pincode}`
    );
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
};

const SelectVehicle = ({ onNext, onPrev }: { onNext: any; onPrev: any }) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [data, setData] = useState<any>(null);
  const [selectedVehicles, setSelectedVehicles] = useState<Set<string>>(
    new Set()
  );

  useEffect(() => {
    const fetchDataAsync = async () => {
      const fetchedData = await fetchData(campainCode, parsedFormData?.pincode);
      setData(fetchedData);
      if (fetchedData && fetchedData.data) {
        setVehicles([
          {
            productId: fetchedData.data[0]?.id,
            slug: "be05",
            name: fetchedData.data[0]?.name,
            image: "/placeholder.svg?height=200&width=300",
            range: "Up to 440 mi",
            description: "For those who live to break boundaries",
            count: 1,
          },
          {
            productId: fetchedData.data[1]?.id,
            slug: "xuv-e9",
            name: fetchedData.data[1]?.name,
            image: "/placeholder.svg?height=200&width=300",
            range: "Up to 440 mi",
            description: "For those who live to break boundaries",
            count: 1,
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
  };

  const updateVehicleCount = (slug: string, increment: boolean) => {
    setVehicles(
      vehicles.map((vehicle) => {
        if (vehicle.slug === slug) {
          const newCount = increment
            ? vehicle.count + 1
            : Math.max(1, vehicle.count - 1);
          return { ...vehicle, count: newCount };
        }
        return vehicle;
      })
    );
  };

  const handleNext = () => {
    if (selectedVehicles.size === 0) {
      alert("Please select at least one vehicle.");
      return;
    }

    const selectedVehicleData = Array.from(selectedVehicles).map((slug) => {
      const vehicle = vehicles.find((v) => v.slug === slug);
      return {
        id: vehicle?.productId,
        name: vehicle?.name,
        count: vehicle?.count,
      };
    });

    console.log(selectedVehicleData);

    const existingData = localStorage.getItem("selectedVehicles");
    if (!existingData) {
      localStorage.setItem(
        "selectedVehicles",
        JSON.stringify(selectedVehicleData)
      );
    }
    onNext();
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
          {vehicles.map((vehicle) => (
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
              <img
                src={vehicle.slug === "be05" ? car1.src : car2.src}
                alt="car"
                className={styles.car_image}
              />

              <div className={styles.car_text}>
                <h1>{vehicle.name}</h1>
                <p style={{ marginTop: "-0.5rem" }}>{vehicle.description}</p>
                <p style={{ color: "#808080", marginTop: "-0.5rem" }}>
                  PROJECTED RANGE
                </p>
                <h1 style={{ marginTop: "-1rem" }}>{vehicle.range}</h1>
                {selectedVehicles.has(vehicle.slug) ? (
                  <div
                    className={styles.button}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "0 1rem",
                    }}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateVehicleCount(vehicle.slug, false);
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
                        updateVehicleCount(vehicle.slug, true);
                      }}
                      style={{
                        background: "none",
                        border: "none",
                        color: "white",
                        cursor: "pointer",
                      }}
                    >
                      <AiOutlinePlus />
                    </button>
                  </div>
                ) : (
                  <button className={styles.button}>
                    RESERVE{" "}
                    <IoIosArrowForward
                      style={{ marginLeft: "0.5rem", marginTop: "-0.2rem" }}
                    />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        {/* Next button */}
        <div className={styles.nextButton} onClick={handleNext}>
          <h1 style={{ marginTop: "0.5rem" }}>Next</h1>
          <IoIosArrowForward />
        </div>
      </div>
    </div>
  );
};

export default SelectVehicle;
