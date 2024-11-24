import Image from "next/image";
import styles from "./Footer.module.scss";
import footerText from "../../../../assets/footerText.png";
import Link from "next/link";
const MahindraLaunchFooter = () => {
  return (
    <Link href="/" className={styles.maindiv}>
      <div className={styles.footerContent}>
        <img src={footerText.src} alt="Logo" className={styles.logo} />
      </div>
    </Link>
  );
};

export default MahindraLaunchFooter;
