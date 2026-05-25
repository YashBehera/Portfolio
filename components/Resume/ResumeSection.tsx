"use client";

import { motion } from "framer-motion";
import { ProfileHeader } from "./ProfileHeader";
import { ExperienceTimeline } from "./ExperienceTimeline";
import { ProjectsGrid } from "./ProjectsGrid";
import { SkillsBento } from "./SkillsBento";

const RevealContainer = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

export function ResumeSection() {
  return (
    <section className="relative min-h-screen py-20 px-5 bg-gradient-to-br from-[#050505] to-[#111111] z-[1]">
      {/* Background glowing orbs to match the hero vibe */}
      <div className="absolute top-[10%] left-[5%] w-[300px] h-[300px] bg-[#FF6B35]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[400px] h-[400px] bg-[#FFFACD]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1100px] mx-auto w-full relative z-10 space-y-20">
        
        <RevealContainer delay={0.1}>
          <ProfileHeader />
        </RevealContainer>

        <RevealContainer delay={0.2}>
          <ExperienceTimeline />
        </RevealContainer>

        <RevealContainer delay={0.2}>
          <ProjectsGrid />
        </RevealContainer>

        <RevealContainer delay={0.2}>
          <SkillsBento />
        </RevealContainer>
      </div>
    </section>
  );
}
