"use client";

import { VideoIntro } from "@/components/Hero/VideoIntro";
import { ResumeSection } from "@/components/Resume/ResumeSection";
import { InfiniteMarquee } from "@/components/ui/InfiniteMarquee";

export default function Home() {
  return (
    <main style={{ width: "100%", overflowX: "clip" }}>
      {/*
        ── Shatter zone ─────────────────────────────────────────────────────────
        The VideoIntro is fixed in the background (z-index: 0).
        A 150vh spacer allows the user to scroll down and trigger the shatter effect.
        As the user scrolls past 150vh, the About section slides up over the video.
      */}
      <div style={{ position: "relative", zIndex: 20 }}>
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            zIndex: 20,
          }}
        >
          <VideoIntro
            videoSource="/assets/videos/hero-video.mp4"
            tagline="Full Stack Developer"
            firstName="YASH"
            lastName="BEHERA"
            subtitle="Building beautiful, performant web experiences with modern technologies"
          />
        </div>
        
      </div> {/* <-- Closing the VideoIntro relative wrapper! */}

      {/* Spacer to allow the fixed hero to shatter before the resume slides up over it. 
          The shatter effect completes at 150vh, so we start the resume here. */}
      <div style={{ paddingTop: "130vh", position: "relative", zIndex: 10 }}>
        <ResumeSection />
      </div>

    {/* Tech Stack Section */}
      <section className="relative min-h-[50vh] flex flex-col items-center justify-center py-20 bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] z-[1]">
        <div className="max-w-7xl w-full mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-br from-[#FF6B35] to-[#FFFACD] bg-clip-text text-transparent inline-block">
              Technology Stack
            </h2>
          </div>

          <div className="relative flex flex-col items-center justify-center overflow-hidden w-full">
            <InfiniteMarquee 
              items={[
                { name: "React 18+" },
                { name: "Next.js 14" },
                { name: "Node.js" },
                { name: "Express" },
                { name: "MongoDB" },
                { name: "Three.js" },
                { name: "Framer Motion" },
                { name: "Tailwind CSS" },
                { name: "TypeScript" },
                { name: "Spring Boot" },
              ]} 
              speed="normal" 
            />
            <InfiniteMarquee 
              items={[
                { name: "Docker" },
                { name: "AWS" },
                { name: "Kubernetes" },
                { name: "WebSockets" },
                { name: "OpenAI API" },
                { name: "YOLO" },
                { name: "OpenCV" },
                { name: "Firebase" },
                { name: "MySQL" },
                { name: "Solidity" },
              ]} 
              direction="right"
              speed="normal" 
              className="mt-4"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "40px",
          background: "#000",
          borderTop: "1px solid rgba(255, 107, 53, 0.2)",
          textAlign: "center",
          color: "rgba(255, 255, 255, 0.6)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <p>© 2024 Yash Sharma. All rights reserved.</p>
        <p style={{ marginTop: "12px", fontSize: "14px" }}>
          Built with React, Next.js, Three.js, and GSAP
        </p>
      </footer>
    </main>
  );
}
