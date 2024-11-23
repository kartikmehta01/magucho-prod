import { IoIosArrowForward } from "react-icons/io";
import logo from "../../../../../assets/logo.png";
import styles from "./NotAllowed.module.scss";
import { useRouter } from "next/navigation";

const NotAllowed: React.FC = () => {
  const router = useRouter();
  return (
    <div className={styles.mainDiv}>
      <img src={logo.src} alt="logo" className={styles.logo} />
      <div className={styles.title}>Wonder on Wheels</div>
      <div className={styles.inputContainer}>
        <div className={styles.prompt}>Access Denied</div>
        <div className={styles.message}>
          You cannot access this page. Please enter a valid invite code to
          continue.
        </div>
      </div>
      <button
        className={styles.continueButton}
        onClick={() => router.push("/mahindra-wonder-on-wheels")}
      >
        Go Back
        <IoIosArrowForward />
      </button>
    </div>
  );
};

export default NotAllowed;
