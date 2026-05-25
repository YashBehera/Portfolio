"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./VideoIntro.module.css";

interface ScrollIndicatorProps {
  heroHeight?: number;
  onScroll?: () => void;
}

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({
  heroHeight = 100,
  onScroll,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const threshold = (heroHeight * window.innerHeight) / 100 * 0.8;

      if (scrolled > threshold) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [heroHeight]);

  const handleClick = () => {
    const heroElement = document.querySelector('[data-hero="true"]');
    if (heroElement) {
      const nextSection = heroElement.nextElementSibling;
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: "smooth" });
        onScroll?.();
      } else {
        window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
        onScroll?.();
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.scrollIndicator} ${!isVisible ? styles.hidden : ""}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label="Scroll to next section"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <div className={styles.scrollLabel}>Scroll to explore</div>
      <div className={styles.scrollLine} />
    </div>
  );
};
