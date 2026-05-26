"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HeroContent }                       from "./HeroContent";
import { VideoControls }                     from "./VideoControls";
import { ScrollIndicator }                   from "./ScrollIndicator";
import { SoundBadge }                        from "./SoundBadge";
import { VideoShatter, VideoShatterHandle }  from "./VideoShatter";
import styles from "./VideoIntro.module.css";

interface VideoIntroProps {
  videoSource?: string;
  tagline?:     string;
  firstName?:   string;
  lastName?:    string;
  subtitle?:    string;
}

export const VideoIntro: React.FC<VideoIntroProps> = ({
  videoSource = "/assets/videos/hero-video.mp4",
  tagline     = "FULL STACK DEVELOPER",
  firstName   = "YASH",
  lastName    = "BEHERA",
  subtitle    = "Building beautiful, performant web experiences",
}) => {
  const heroRef           = useRef<HTMLDivElement>(null);
  const contentLayerRef   = useRef<HTMLDivElement>(null);
  const shatterRef        = useRef<VideoShatterHandle>(null);

  // Track whether the shatter canvas is active (avoid redundant setVisible calls)
  const shatterActiveRef  = useRef(false);

  const [isPlaying,      setIsPlaying]      = useState(true);
  const [isMuted,        setIsMuted]        = useState(true);
  const [showSoundBadge, setShowSoundBadge] = useState(true);

  // Video element state & refs (using state setters to bypass hydration/mount timing races)
  const [foregroundVideoState, setForegroundVideoState] = useState<HTMLVideoElement | null>(null);
  const [backgroundVideoState, setBackgroundVideoState] = useState<HTMLVideoElement | null>(null);
  const foregroundVideoRef = useRef<HTMLVideoElement | null>(null);
  const backgroundVideoRef = useRef<HTMLVideoElement | null>(null);

  const setForegroundVideo = (el: HTMLVideoElement | null) => {
    foregroundVideoRef.current = el;
    setForegroundVideoState(el);
  };
  const setBackgroundVideo = (el: HTMLVideoElement | null) => {
    backgroundVideoRef.current = el;
    setBackgroundVideoState(el);
  };

  useEffect(() => {
    // Update debug info after hydration
    const urlEl = document.getElementById('debug-url');
    if (urlEl) urlEl.innerText = window.location.href;
    const scriptEl = document.getElementById('debug-script-run');
    if (scriptEl) {
      scriptEl.innerText = 'Yes';
      scriptEl.style.color = 'lime';
    }
  }, []);

  // ── Entrance animations (GSAP) ─────────────────────────────────────────────
  // IMPORTANT: We do NOT animate foregroundVideoRef or backgroundVideoRef with
  // GSAP because GSAP sets inline opacity that fights the scroll handler.
  // Instead, we animate only the content layer and controls.
  useEffect(() => {
    if (!heroRef.current) return;
    const tl = gsap.timeline({ delay: 0.2 });

    if (contentLayerRef.current) {
      gsap.set(contentLayerRef.current, { opacity: 0, y: 30 });
      tl.to(contentLayerRef.current, { opacity: 1, y: 0, duration: 1.0, ease: "power3.out" });
    }
  }, []);

  // ── Video Events Debugger & Auto-load ─────────────────────────────────────────
  useEffect(() => {
    if (!foregroundVideoState || !backgroundVideoState) return;

    const video = foregroundVideoState;
    const bgVideo = backgroundVideoState;

    // Force explicit video loading
    video.load();
    bgVideo.load();

    const eventsList: string[] = [];
    const logEvent = (name: string) => {
      eventsList.push(`${name}(rs:${video.readyState})`);
      if (eventsList.length > 5) eventsList.shift();
      const el = document.getElementById("debug-video-events");
      if (el) el.innerText = eventsList.join(" -> ");
      
      const debugVideo = document.getElementById('debug-video');
      if (debugVideo) debugVideo.innerText = video.readyState.toString();
    };

    const events = [
      "loadstart", "progress", "suspend", "emptied", "stalled", "error",
      "loadedmetadata", "loadeddata", "canplay", "canplaythrough", "playing", "waiting", "pause"
    ];

    events.forEach(evt => video.addEventListener(evt, () => logEvent(evt)));

    const handleError = () => {
      const errEl = document.getElementById('debug-error');
      if (errEl) errEl.innerText = "Video Err: " + (video.error ? `${video.error.code} - ${video.error.message}` : "unknown");
    };
    video.addEventListener("error", handleError);

    // Initial check log
    logEvent("init_check");

    return () => {
      events.forEach(evt => video.removeEventListener(evt, () => logEvent(evt)));
      video.removeEventListener("error", handleError);
    };
  }, [foregroundVideoState, backgroundVideoState]);

  // ── Autoplay ───────────────────────────────────────────────────────────────
  useEffect(() => {
    const playAll = () => {
      if (backgroundVideoRef.current && foregroundVideoRef.current) {
        backgroundVideoRef.current.play().catch(() => {});
        foregroundVideoRef.current.play().catch(() => {});
      }
    };
    playAll();

    const onInteraction = () => {
      playAll();
      document.removeEventListener("click",      onInteraction);
      document.removeEventListener("touchstart", onInteraction);
    };
    document.addEventListener("click",      onInteraction);
    document.addEventListener("touchstart", onInteraction);
    return () => {
      document.removeEventListener("click",      onInteraction);
      document.removeEventListener("touchstart", onInteraction);
    };
  }, [foregroundVideoState, backgroundVideoState]);

  // ── Scroll handler — drives the SHATTER effect (zero re-renders) ──────────
  useEffect(() => {
    if (typeof window === "undefined") return;

    const ACTIVATE_AT   = 0.10; // show particles at 10% scroll

    const handleScroll = () => {
      if (!heroRef.current) return;
      const mainEl = document.querySelector('main');
      const scrollTop = mainEl ? mainEl.scrollTop : 0;
      // Scale progress over 1 window.innerHeight so shatter completes perfectly when snap to next section
      const p = Math.max(0, Math.min(1, scrollTop / window.innerHeight));

      // 1. Activate/deactivate WebGL to save battery
      const shouldBeActive = p > ACTIVATE_AT && p < 1.0;

      // Update scroll count
      const countEl = document.getElementById('debug-scroll-count');
      if (countEl) {
        countEl.innerText = (parseInt(countEl.innerText || "0") + 1).toString();
      }
      
      const scrollYEl = document.getElementById('debug-scroll-y');
      if (scrollYEl) scrollYEl.innerText = scrollTop.toFixed(0);

      // 1. Drive the Three.js particle system
      shatterRef.current?.setProgress(p);

      // 2. Show/hide particle canvas
      if (shouldBeActive !== shatterActiveRef.current) {
        shatterActiveRef.current = shouldBeActive;
        shatterRef.current?.setVisible(shouldBeActive);
      }

      // 3. Foreground video: visible before ACTIVATE_AT, hidden after
      if (foregroundVideoRef.current) {
        const vid = foregroundVideoRef.current;
        // Clear any leftover GSAP inline styles on first scroll
        vid.style.removeProperty("will-change");
        if (p < ACTIVATE_AT) {
          vid.style.transform    = "none";
          vid.style.borderRadius = "0px";
          vid.style.opacity      = "1";
        } else {
          vid.style.opacity      = "0";
        }
      }

      // 4. Background glow: fade out
      if (backgroundVideoRef.current) {
        const bg = backgroundVideoRef.current;
        bg.style.removeProperty("will-change");
        bg.style.opacity = `${Math.max(0, 0.6 - p * 1.2)}`;
      }

      // 5. Content layer: slide up + fade in first 15% of scroll
      if (contentLayerRef.current) {
        const cl = contentLayerRef.current;
        cl.style.opacity   = `${Math.max(0, 1 - p / 0.15)}`;
        cl.style.transform = `translateY(${scrollTop * 0.25}px) translateZ(0)`;
      }

      // 6. Controls fade on scroll
      const controls = heroRef.current?.querySelector(
        `.${styles.controlsContainer}`
      ) as HTMLDivElement | null;
      if (controls) controls.style.opacity = `${Math.max(0, 1 - p * 6)}`;

      // 7. Fade out the entire hero container (including gradients) at the end
      if (heroRef.current) {
        // Particles fade out between p=0.78 and p=1.0. We fade the whole container to match.
        const fadeOutProgress = p < 0.78 ? 0 : (p - 0.78) / 0.22;
        heroRef.current.style.opacity = `${Math.max(0, 1 - fadeOutProgress)}`;
        heroRef.current.style.pointerEvents = p > 0.8 ? "none" : "auto";
      }

      // DEBUG UPDATE
      const debugP = document.getElementById('debug-p');
      if (debugP) debugP.innerText = p.toFixed(3);
      const debugActive = document.getElementById('debug-active');
      if (debugActive) debugActive.innerText = shatterActiveRef.current.toString();
      const debugVideo = document.getElementById('debug-video');
      if (debugVideo && foregroundVideoRef.current) debugVideo.innerText = foregroundVideoRef.current.readyState.toString();
    };

    const mainEl = document.querySelector('main');
    if (mainEl) {
      mainEl.addEventListener("scroll", handleScroll, { passive: true });
    }
    
    // Call once initially to bind debug parameters and establish initial state
    handleScroll();

    return () => {
      if (mainEl) {
        mainEl.removeEventListener("scroll", handleScroll);
      }
    };
  }, [foregroundVideoState, backgroundVideoState]);

  // ── Play / pause / mute ────────────────────────────────────────────────────
  const handlePlayPause = () => {
    if (foregroundVideoRef.current && backgroundVideoRef.current) {
      if (isPlaying) {
        foregroundVideoRef.current.pause();
        backgroundVideoRef.current.pause();
      } else {
        foregroundVideoRef.current.play().catch(console.warn);
        backgroundVideoRef.current.play().catch(console.warn);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleMuteToggle = () => {
    if (foregroundVideoRef.current && backgroundVideoRef.current) {
      const muted = !isMuted;
      foregroundVideoRef.current.muted  = muted;
      backgroundVideoRef.current.muted  = muted;
      setIsMuted(muted);
      if (!muted) setShowSoundBadge(false);
    }
  };

  return (
    <div ref={heroRef} className={styles.hero} data-hero="true">
      {/* ── Blurred background glow ── */}
      <div className={styles.videoContainer}>
        <video
          ref={setBackgroundVideo}
          className={`${styles.videoElement} ${styles.backgroundVideo}`}
          src={videoSource}
          autoPlay muted loop playsInline preload="auto"
          crossOrigin="anonymous"
        />
      </div>

      {/* ── Main foreground video ── */}
      <video
        ref={setForegroundVideo}
        className={styles.foregroundVideo}
        src={videoSource}
        autoPlay muted loop playsInline preload="auto"
        crossOrigin="anonymous"
      />

      {/* ── Shatter canvas (activates on scroll) ── */}
      <VideoShatter ref={shatterRef} videoRef={foregroundVideoRef} />

      {/* ── Text content ── */}
      <div ref={contentLayerRef} className={styles.contentLayer}>
        <HeroContent
          tagline={tagline}
          firstName={firstName}
          lastName={lastName}
          subtitle={subtitle}
        />
      </div>

      {/* ── Interactive controls ── */}
      <VideoControls
        isPlaying={isPlaying}
        isMuted={isMuted}
        onPlayPause={handlePlayPause}
        onMuteToggle={handleMuteToggle}
      />
      <SoundBadge
        isVisible={showSoundBadge && isMuted}
        onDismiss={() => setShowSoundBadge(false)}
      />

      <ScrollIndicator heroHeight={100} />
    </div>
  );
};
