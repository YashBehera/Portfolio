"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface HeroContentProps {
  tagline?: string;
  firstName?: string;
  lastName?: string;
  subtitle?: string;
}

export const HeroContent: React.FC<HeroContentProps> = ({
  tagline = "FULL STACK DEVELOPER",
  firstName = "YASH",
  lastName = "BEHERA",
  subtitle = "Building beautiful, performant web experiences",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const timeline = gsap.timeline();

    if (taglineRef.current) {
      timeline.fromTo(
        taglineRef.current,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        0
      );
    }

    if (nameRef.current) {
      const letters = nameRef.current.querySelectorAll(".letter");
      timeline.fromTo(
        letters,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.08,
        },
        0.3
      );
    }

    if (subtitleRef.current) {
      timeline.fromTo(
        subtitleRef.current,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        0.8
      );
    }

    return () => {
      timeline.kill();
    };
  }, []);

  const renderNameLetters = (text: string) => {
    return text.split("").map((letter, index) => (
      <span key={index} className="letter">
        {letter}
      </span>
    ));
  };

  return (
    <div
      ref={containerRef}
      style={{
        textAlign: "center",
        zIndex: 5,
        pointerEvents: "none",
      }}
    >
      <p
        ref={taglineRef}
        style={{
          fontSize: "clamp(10px, 1.2vw, 12px)",
          fontWeight: 600,
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "rgba(255, 255, 255, 0.7)",
          marginBottom: "clamp(12px, 2vw, 24px)",
        }}
      >
        {tagline}
      </p>

      <div
        ref={nameRef}
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "8px",
          flexWrap: "wrap",
          marginBottom: "clamp(16px, 3vw, 32px)",
        }}
      >
        <div
          style={{
            fontSize: "clamp(48px, 12vw, 96px)",
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-2px",
            color: "#FFFFFF",
          }}
        >
          {renderNameLetters(firstName)}
        </div>
        <div
          style={{
            fontSize: "clamp(48px, 12vw, 96px)",
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-2px",
            color: "#FF6B35",
          }}
        >
          {renderNameLetters(lastName)}
        </div>
      </div>

      <p
        ref={subtitleRef}
        style={{
          fontSize: "clamp(14px, 2vw, 20px)",
          fontWeight: 400,
          letterSpacing: "0.5px",
          color: "rgba(255, 255, 255, 0.8)",
          maxWidth: "600px",
          lineHeight: 1.6,
          margin: "0 auto",
        }}
      >
        {subtitle}
      </p>
    </div>
  );
};
