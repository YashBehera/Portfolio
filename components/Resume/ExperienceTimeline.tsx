"use client";

import { useRef, MouseEvent } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

const experiences = [
  {
    type: "work",
    title: "Project Intern",
    organization: "Hindustan Petroleum Corporation Limited",
    duration: "June 2025 – July 2025",
    location: "Hyderabad, India",
    achievements: [
      "Optimized dependency resolution using HashMap/HashSet lookups.",
      "Reduced algorithm complexity from O(N²) to O(N).",
      "Automated scalable workflow routing and approval pipelines.",
      "Reduced manual intervention using automation.",
      "Implemented hierarchical RBAC (Role-Based Access Control).",
      "Secured data access across organizational levels.",
    ],
    tech: ["React", "RESTful APIs", "Spring Boot", "MySQL", "Spring Data JPA", "Spring Security", "Maven"],
  },
  {
    type: "work",
    title: "Freelance Front-End Developer",
    organization: "The House Of Pool",
    duration: "February 2025 – March 2025",
    location: "Vellore, India",
    achievements: [
      "Automated usage-based billing system, reducing reconciliation time by 80%.",
      "Built O(N log N) multi-criteria ranking system.",
      "Managed active/closed sessions in real time.",
      "Built real-time inventory and sales pipelines.",
      "Used O(1) hash lookups and debouncing to scale platform to 50+ concurrent sessions.",
      "Synced hundreds of daily inventory events with sub-second latency.",
    ],
    tech: ["React", "JavaScript", "Firebase", "MongoDB", "Real-time Data Sync"],
  },
  {
    type: "education",
    title: "Bachelor of Technology in Information Technology",
    organization: "Vellore Institute of Technology",
    duration: "September 2022 – July 2026",
    location: "Vellore, India",
    achievements: [
      "CGPA: 9.5 / 10",
      "Core Coursework: Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Blockchain",
    ],
    tech: [],
  },
];

// 3D Hover Card Component
const Card3D = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full transition-all duration-300 ease-out"
    >
      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
        style={{
          background: "radial-gradient(circle at center, rgba(255,107,53,0.1) 0%, transparent 70%)"
        }}
      />
      
      <div 
        style={{ transform: "translateZ(30px)" }}
        className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-2xl hover:border-[#FF6B35]/30 transition-colors"
      >
        {children}
      </div>
    </motion.div>
  );
};

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Tracing beam progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end 80%"],
  });

  const beamHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  // Optional glow trail along the beam
  const beamOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <div className="mb-20" ref={containerRef}>
      <h3 className="text-3xl font-bold mb-10 text-white/90 flex items-center gap-3">
        <Briefcase className="text-[#FF6B35]" /> Experience & Education
      </h3>
      <div className="relative ml-4 md:ml-6 space-y-16">
        
        {/* Background dotted line for the timeline */}
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[url('data:image/svg+xml,%3Csvg width=\\'2\\' height=\\'8\\' viewBox=\\'0 0 2 8\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cpath d=\\'M0 0h2v4H0z\\' fill=\\'rgba(255,255,255,0.1)\\' /%3E%3C/svg%3E')] opacity-50" />
        
        {/* Animated Tracing Beam */}
        <motion.div
          className="absolute left-0 top-0 w-[3px] bg-gradient-to-b from-[#FF6B35] via-[#FFFACD] to-transparent shadow-[0_0_20px_rgba(255,107,53,1)] z-10 origin-top rounded-full"
          style={{ height: beamHeight, opacity: beamOpacity }}
        />

        {experiences.map((exp, i) => (
          <div key={i} className="relative pl-8 md:pl-16 group perspective-1000">
            {/* Timeline Dot with pulsing animation */}
            <div className="absolute -left-[7px] top-6 w-4 h-4 rounded-full bg-[#111] border-[3px] border-[#333] z-20 group-hover:border-[#FF6B35] transition-colors duration-300" />
            <motion.div 
              className="absolute -left-[7px] top-6 w-4 h-4 rounded-full bg-[#FF6B35] shadow-[0_0_20px_rgba(255,107,53,0.9)] z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            
            {/* 3D Card Effect */}
            <Card3D>
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div>
                  <h4 className="text-2xl font-bold text-white/90 mb-2 flex items-center gap-2">
                    {exp.type === "education" && <GraduationCap size={22} className="text-[#FF6B35]" />}
                    {exp.title}
                  </h4>
                  <div className="text-[#FFFACD] font-medium text-lg tracking-wide">{exp.organization}</div>
                </div>
                <div className="text-left md:text-right mt-1 md:mt-0">
                  <div className="text-white/70 text-sm font-semibold bg-white/10 px-4 py-1.5 rounded-full inline-block mb-2 shadow-inner border border-white/5">
                    {exp.duration}
                  </div>
                  <div className="text-white/40 text-sm">{exp.location}</div>
                </div>
              </div>
              
              <ul className="list-none ml-2 space-y-3 text-white/70 mb-6">
                {exp.achievements.map((ach, j) => (
                  <li key={j} className="relative pl-5 leading-relaxed text-sm md:text-base">
                    <span className="absolute left-0 top-2 w-1.5 h-1.5 bg-gradient-to-br from-[#FF6B35] to-[#FFFACD] rounded-full" />
                    {ach}
                  </li>
                ))}
              </ul>

              {exp.tech.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-white/10">
                  {exp.tech.map((t, j) => (
                    <span key={j} className="px-3 py-1 rounded-md text-xs font-semibold bg-gradient-to-r from-[#FF6B35]/10 to-transparent text-[#FF6B35] border border-[#FF6B35]/20 hover:bg-[#FF6B35]/20 transition-colors">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </Card3D>
          </div>
        ))}
      </div>
    </div>
  );
}
