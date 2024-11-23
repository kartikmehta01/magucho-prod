import { useState } from "react";
import styles from "./SpecsComponent.module.scss";
import image from "@/components/AssetCard/image";
import specs_image from "../../../../assets/specs_car.png";

const SpecsComponent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("BE");

  const specs = {
    drive: {
      battery: { label: "Battery", value: "Long range" },
      range: { label: "Range", value: "100km" },
      acceleration: { label: "Acceleration", value: "4.2 s 0-60 kmph" },
      driveType: { label: "Drive", value: "Dual Motor All Wheel-Drive" },
    },
    dimensions: {
      battery: { label: "Battery", value: "Long range" },
      range: { label: "Range", value: "100km" },
      acceleration: { label: "Acceleration", value: "4.2 s 0-60 kmph" },
    },
  };

  return (
    <div className={styles.maindiv}>
      <div className={styles.container}>
        <h1 className={styles.mainTitle}>
          Explore the Specs. Discover the Details.
        </h1>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === "BE" ? styles.active : ""}`}
            onClick={() => setActiveTab("BE")}
          >
            BE Specs
          </button>
          <button
            className={`${styles.tab} ${activeTab === "XUV" ? styles.active : ""}`}
            onClick={() => setActiveTab("XUV")}
          >
            XUV.e Specs
          </button>
        </div>

        <div className={styles.driveContainer}>
          <h1 className={styles.text}>Drive</h1>

          <div className={styles.driveTexts}>
            {Object.entries(specs.drive).map(([key, item]) => (
              <div key={key} className={styles.singleText}>
                <span className={styles.label}>{item.label}</span>
                <span className={styles.value}>{item.value}</span>
              </div>
            ))}
          </div>
          <div className={styles.divider}></div>
        </div>

        <div className={styles.ImageAndTextContainer}>
          <div className={styles.dimensionsContainer}>
            <h1 className={styles.text}>Dimensions</h1>
            <div className={styles.dimensionsTexts}>
              {Object.entries(specs.dimensions).map(([key, item]) => (
                <div key={key} className={styles.singleText}>
                  <span className={styles.label}>{item.label}</span>
                  <span className={styles.value}>{item.value}</span>
                </div>
              ))}
            </div>
            <div className={styles.dimensionsTexts}>
              {Object.entries(specs.dimensions).map(([key, item]) => (
                <div key={key} className={styles.singleText}>
                  <span className={styles.label}>{item.label}</span>
                  <span className={styles.value}>{item.value}</span>
                </div>
              ))}
            </div>
            <div className={styles.dimensionsTexts}>
              {Object.entries(specs.dimensions).map(([key, item]) => (
                <div key={key} className={styles.singleText}>
                  <span className={styles.label}>{item.label}</span>
                  <span className={styles.value}>{item.value}</span>
                </div>
              ))}
            </div>
            <div className={styles.dimensionsTexts}>
              {Object.entries(specs.dimensions).map(([key, item]) => (
                <div key={key} className={styles.singleText}>
                  <span className={styles.label}>{item.label}</span>
                  <span className={styles.value}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.specsImage}>
            <img src={specs_image.src} alt="specs_image" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecsComponent;
