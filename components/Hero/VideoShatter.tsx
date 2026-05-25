"use client";

import React, { useEffect, useImperativeHandle, useRef } from "react";
import type { VideoShatterEffect } from "@/lib/video-shatter";

// ── Public handle exposed to VideoIntro ───────────────────────────────────────
export interface VideoShatterHandle {
  setProgress: (p: number) => void;
  setVisible:  (v: boolean) => void;
}

interface Props {
  videoRef: React.RefObject<HTMLVideoElement | null>;
}

export const VideoShatter = React.forwardRef<VideoShatterHandle, Props>(
  ({ videoRef }, ref) => {
    const canvasRef   = useRef<HTMLCanvasElement>(null);
    const effectRef   = useRef<VideoShatterEffect | null>(null);
    const readyRef    = useRef(false);
    const wantVisible = useRef(false);

    // ── Imperative API — called directly from scroll handler (no re-renders) ──
    useImperativeHandle(ref, () => ({
      setProgress(p: number) {
        effectRef.current?.setProgress(p);
      },
      setVisible(v: boolean) {
        wantVisible.current = v;
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.style.opacity         = v && readyRef.current ? "1" : "0";
        canvas.style.pointerEvents   = "none";
      },
    }), []);

    // ── Boot: create effect, sample video, then signal ready ─────────────────
    useEffect(() => {
      let mounted    = true;
      let localEffect: VideoShatterEffect | null = null;

      const boot = async () => {
        if (!canvasRef.current || !mounted) return;

        const { VideoShatterEffect, waitForVideoReady } = await import(
          "@/lib/video-shatter"
        );
        if (!mounted || !canvasRef.current) return;

        localEffect       = new VideoShatterEffect(canvasRef.current);
        effectRef.current = localEffect;

        const waitForVideo = (): Promise<HTMLVideoElement | null> => {
          return new Promise((resolve) => {
            if (videoRef.current) {
              resolve(videoRef.current);
              return;
            }
            const interval = setInterval(() => {
              if (!mounted) {
                clearInterval(interval);
                resolve(null);
              } else if (videoRef.current) {
                clearInterval(interval);
                resolve(videoRef.current);
              }
            }, 50);
            setTimeout(() => {
              clearInterval(interval);
              resolve(videoRef.current);
            }, 5000);
          });
        };

        const video = await waitForVideo();
        if (!video || !mounted) return;

        await waitForVideoReady(video);
        if (!mounted) return;

        await localEffect.initFromVideo(video);
        readyRef.current = true;

        // Honour a pending setVisible(true) that arrived before we were ready
        if (wantVisible.current && canvasRef.current) {
          canvasRef.current.style.opacity = "1";
        }
      };

      boot();

      const onResize = () => effectRef.current?.resize();
      window.addEventListener("resize", onResize);

      return () => {
        mounted = false;
        window.removeEventListener("resize", onResize);
        localEffect?.dispose();
        effectRef.current = null;
        readyRef.current  = false;
      };
    }, []); // mount-only

    /*
      The canvas uses position:absolute with inset:0 but NO width/height CSS.
      Three.js renderer.setSize(W, H, true) will set the canvas intrinsic
      pixel dimensions AND the CSS width/height attributes in px so they stay
      in sync. The canvas overflows its parent slightly in some cases but the
      parent hero div has overflow:hidden which clips it cleanly.
    */
    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position:      "absolute",
          top:           0,
          left:          0,
          width:         "100%",
          height:        "100%",
          zIndex:        4,
          opacity:       0,
          pointerEvents: "none",
          display:       "block",
        }}
      />
    );
  }
);

VideoShatter.displayName = "VideoShatter";
