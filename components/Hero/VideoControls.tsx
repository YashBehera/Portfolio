"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./VideoIntro.module.css";

interface VideoControlsProps {
  onPlayPause: () => void;
  onMuteToggle: () => void;
  isPlaying: boolean;
  isMuted: boolean;
  autoHideDelay?: number;
}

export const VideoControls: React.FC<VideoControlsProps> = ({
  onPlayPause,
  onMuteToggle,
  isPlaying,
  isMuted,
  autoHideDelay = 5000,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const resetAutoHide = () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }

      gsap.to(containerRef.current, {
        opacity: 1,
        duration: 0.3,
      });

      hideTimeoutRef.current = setTimeout(() => {
        if (containerRef.current) {
          gsap.to(containerRef.current, {
            opacity: 0.3,
            duration: 0.3,
          });
        }
      }, autoHideDelay);
    };

    gsap.set(containerRef.current, { opacity: 1 });
    const initialTimeout = setTimeout(() => {
      if (containerRef.current) {
        gsap.to(containerRef.current, {
          opacity: 0.3,
          duration: 0.3,
        });
      }
    }, autoHideDelay);

    window.addEventListener("mousemove", resetAutoHide);
    window.addEventListener("touchmove", resetAutoHide);

    return () => {
      clearTimeout(initialTimeout);
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
      window.removeEventListener("mousemove", resetAutoHide);
      window.removeEventListener("touchmove", resetAutoHide);
    };
  }, [autoHideDelay]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        onPlayPause();
      } else if (e.key.toLowerCase() === "m") {
        onMuteToggle();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onPlayPause, onMuteToggle]);

  return (
    <div ref={containerRef} className={styles.controlsContainer + " " + styles.visible}>
      <button
        className={styles.glassButton}
        onClick={onPlayPause}
        title={isPlaying ? "Pause (Space)" : "Play (Space)"}
        aria-label={isPlaying ? "Pause video" : "Play video"}
      >
        {isPlaying ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21" />
          </svg>
        )}
      </button>

      <button
        className={styles.glassButton}
        onClick={onMuteToggle}
        title={isMuted ? "Unmute (M)" : "Mute (M)"}
        aria-label={isMuted ? "Unmute audio" : "Mute audio"}
      >
        {isMuted ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19" />
            <line x1="15.54" y1="3.51" x2="20.49" y2="8.46" />
            <line x1="20.49" y1="3.51" x2="15.54" y2="8.46" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19" />
            <path d="M15.54 8.46a6.5 6.5 0 0 1 0 9.07m4.95-14.05a10.76 10.76 0 0 1 1.57 13.64" />
          </svg>
        )}
      </button>
    </div>
  );
};
