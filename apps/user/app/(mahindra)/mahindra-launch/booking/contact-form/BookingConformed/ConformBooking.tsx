import React from "react";
import styles from "./conformBooking.module.scss";
import successIcon from "../../../../../../assets/success.png";
import { IoIosArrowForward } from "react-icons/io";
import router from "next/router";

// Import any necessary components or hooks
// import { SomeComponent } from 'path/to/component';
// import { useSomeHook } from 'path/to/hook';

const ConformBooking: React.FC<{ onPrev: any }> = ({ onPrev }) => {
  // Define any state or hooks here
  // const [state, setState] = useState(initialState);

  // Define any functions or handlers here
  // const handleEvent = () => { ... };

  return (
    <div className={styles.mainDiv}>
      <img src={successIcon.src} alt="success" className={styles.successIcon} />
      <h1 className={styles.mainHeading}>
        Your test drive booking has
        <br /> been confirmed!
      </h1>
      <p className={styles.subHeading}>
        Invite friends and family to join in on this unforgettable experience—
        because <br /> the thrill of driving is even better when shared.
      </p>
      <div className={styles.buttonContainer}>
        <div onClick={onPrev} className={styles.inviteButton}>
          INVITE FRIENDS
          <IoIosArrowForward />
        </div>
        <div onClick={onPrev} className={styles.viewButton}>
          VIEW BOOKING DETAILS
          <IoIosArrowForward />
        </div>
      </div>

      <div
        className={styles.goBackButton}
        onClick={() => router.push("/mahindra-launch")}
      >
        <h1>
          BACK TO HOME <IoIosArrowForward />
        </h1>
      </div>
    </div>
  );
};

export default ConformBooking;
