"use client";

import React, { useEffect, useRef } from "react";
import styles from "./VideoIntro.module.css";

export const CinematicDivider: React.FC = () => {
  const pathRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const coreRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      if (!pathRef.current || !glowRef.current || !coreRef.current) return;

      const scrolled = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress clamped between 0 and 1
      const progress = Math.max(0, Math.min(1, scrolled / windowHeight));

      // Morph the curve control point Y coordinate:
      // At scroll 0 (progress 0): Control Y is 120 (deep cinematic bend).
      // At scroll 100vh (progress 1): Control Y is 60 (perfectly flat line).
      const startY = 120;
      const endY = 60;
      const controlY = startY - (startY - endY) * progress;

      // Direct DOM manipulation of SVG path attributes for maximum performance (60fps)
      const pathData = `M 0 60 Q 720 ${controlY} 1440 60 L 1440 120 L 0 120 Z`;
      const lineData = `M 0 60 Q 720 ${controlY} 1440 60`;

      pathRef.current.setAttribute("d", pathData);
      glowRef.current.setAttribute("d", lineData);
      coreRef.current.setAttribute("d", lineData);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run initial alignment
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={styles.dividerContainer}>
      <svg
        className={styles.dividerSvg}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Glowing linear gradient: orange to gold to orange, fading to transparent at the edges */}
          <linearGradient id="dividerGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6B35" stopOpacity="0" />
            <stop offset="20%" stopColor="#FF6B35" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#FFFACD" stopOpacity="1" />
            <stop offset="80%" stopColor="#FF6B35" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FF6B35" stopOpacity="0" />
          </linearGradient>

          {feGlowFilter()}
        </defs>

        {/* Cinematic filled region below the curve, blending into About section background */}
        <path
          ref={pathRef}
          d="M 0 60 Q 720 120 1440 60 L 1440 120 L 0 120 Z"
          fill="#0f0f0f"
        />

        {/* Thick, blurred neon glow path */}
        <path
          ref={glowRef}
          d="M 0 60 Q 720 120 1440 60"
          stroke="url(#dividerGlow)"
          strokeWidth="4"
          filter="url(#dividerGlowFilter)"
          fill="none"
        />

        {/* Thin, intense bright center core path */}
        <path
          ref={coreRef}
          d="M 0 60 Q 720 120 1440 60"
          stroke="#FFFACD"
          strokeWidth="1.5"
          opacity="0.9"
          fill="none"
        />
      </svg>
    </div>
  );
};

// SVG filter helper for the drop-shadow glowing effect
function feGlowFilter() {
  return (
    <filter
      id="dividerGlowFilter"
      x="-30%"
      y="-30%"
      width="160%"
      height="160%"
      colorInterpolationFilters="sRGB"
    >
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feComponentTransfer in="blur" result="boost">
        <feFuncA type="linear" slope="1.5" />
      </feComponentTransfer>
      <feMerge>
        <feMergeNode in="boost" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  );
}
