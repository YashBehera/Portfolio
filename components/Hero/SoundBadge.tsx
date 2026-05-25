"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./VideoIntro.module.css";

interface SoundBadgeProps {
  isVisible: boolean;
  onDismiss?: () => void;
  displayDuration?: number;
}

export const SoundBadge: React.FC<SoundBadgeProps> = ({
  isVisible,
  onDismiss,
  displayDuration = 3500,
}) => {
  const badgeRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!badgeRef.current) return;

    if (isVisible) {
      badgeRef.current.classList.add(styles.visible);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        if (badgeRef.current) {
          gsap.to(badgeRef.current, {
            opacity: 0,
            scale: 0.8,
            duration: 0.3,
            onComplete: () => {
              badgeRef.current?.classList.remove(styles.visible);
              onDismiss?.();
            },
          });
        }
      }, displayDuration);
    } else {
      badgeRef.current.classList.remove(styles.visible);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isVisible, displayDuration, onDismiss]);

  return (
    <div ref={badgeRef} className={styles.soundBadge}>
      🔊 Tap for sound
    </div>
  );
};
