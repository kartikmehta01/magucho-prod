'use client';

import 'assets/style/styles';
import { MAHINDRA_LANDING_VIDEO, MAHINDRA_LOGO } from '../../../assets';
import { useRouter } from 'next/navigation';

import { useEffect, useRef, useState } from 'react';
import styles from './mahindra-launch.module.scss';

const MahindraLaunchPage = () => {
  const router = useRouter();
  const videoSectionRef = useRef<HTMLElement>(null);
  const [videoExpansion, setVideoExpansion] = useState(0);

  useEffect(() => {
    let rafId: number;

    const handleScroll = () => {
      rafId = requestAnimationFrame(() => {
        if (videoSectionRef.current) {
          const rect = videoSectionRef.current.getBoundingClientRect();
          const viewportHeight = window.innerHeight;
          const scrollProgress = 1 - (rect.top / viewportHeight);
          setVideoExpansion(Math.max(0, Math.min(0.8, (scrollProgress - 0.3) / 0.7))); // Start at 30% and end at 100%
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Call once to set initial state

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const scale = 0.8 + (videoExpansion * 0.2); // Scale from 70% to 100%
  const borderRadius = 20;

  const handleReserveClick = () => {
    router.push('/mahindra-launch/booking/contact-form');
  };

  return (
    <div className={styles.pageContainer}>
      <section className={styles.topSection}>
        <div className={styles.contentContainer}>
            <img src={MAHINDRA_LOGO} alt="Logo" className={styles.logo} />
            <h1>Introducing</h1>
            <h2>Wonder on Wheels</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <button className={styles.reserveButton} onClick={handleReserveClick}>
              Reserve Your Exclusive Experience
            </button>
        </div>
      </section>

      <section ref={videoSectionRef} className={styles.videoSection}>
        <div className={styles.videoContainer}>
          <video
            className={styles.video}
            style={{
              transform: `scale(${scale})`,
              borderRadius: `${borderRadius}px`,
            }}
            autoPlay
            loop
            muted
            playsInline
          >
            <source src={MAHINDRA_LANDING_VIDEO} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

    <section className={styles.exclusiveSection}>
      <div className={styles.exclusiveContainer}>
        <h3 className={styles.exclusiveHeading}>Exclusively For You</h3>
        <h2 className={styles.exclusiveSubheading}>Wonder on Wheels</h2>
        <div className={styles.cardContainer}>
          <div className={styles.card}>
            <h4>Unparalleled Comfort</h4>
            <p>Experience luxury like never before with our state-of-the-art interiors and ergonomic design.</p>
          </div>
          <div className={styles.card}>
            <h4>Powerful Performance</h4>
            <p>Unleash the beast within with our high-performance engine and advanced drivetrain technology.</p>
          </div>
          <div className={styles.card}>
            <h4>Cutting-edge Technology</h4>
            <p>Stay connected and in control with our intuitive infotainment system and smart features.</p>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};

export default MahindraLaunchPage;
