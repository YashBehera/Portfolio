"use client";

import React, { useEffect, useRef } from "react";
import { CinematicParticles } from "@/lib/three-utils";
import styles from "./VideoIntro.module.css";

interface CinematicLayerProps {
  onReady?: () => void;
}

export const CinematicLayer: React.FC<CinematicLayerProps> = ({ onReady }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<CinematicParticles | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    try {
      const canvas = canvasRef.current;
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) {
        console.warn("WebGL not supported, skipping particle effects");
        onReady?.();
        return;
      }

      particlesRef.current = new CinematicParticles(canvas);

      setTimeout(() => {
        particlesRef.current?.fadeIn(400);
      }, 200);

      onReady?.();

      const handleResize = () => {
        particlesRef.current?.resize();
      };

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        particlesRef.current?.dispose();
      };
    } catch (error) {
      console.error("Failed to initialize cinematic particles:", error);
      onReady?.();
    }
  }, [onReady]);

  return (
    <div className={styles.canvasContainer}>
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
};
