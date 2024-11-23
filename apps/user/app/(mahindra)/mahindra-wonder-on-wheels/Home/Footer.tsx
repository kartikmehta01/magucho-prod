import Image from "next/image";
import styles from "./Footer.module.scss";
import footerText from "../../../../assets/footerText.png";
const MahindraLaunchFooter = () => {
  return (
    <div className={styles.maindiv}>
      <div className={styles.footerContent}>
        <img src={footerText.src} alt="Logo" className={styles.logo} />
      </div>
    </div>
  );
};

export default MahindraLaunchFooter;
