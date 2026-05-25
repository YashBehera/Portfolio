"use client";

import { useState } from "react";
import { FolderGit2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Meteors } from "@/components/ui/Meteors";
import { TextGenerateEffect } from "@/components/ui/TextGenerateEffect";

const projects = [
  {
    title: "Lexpal — AI-Powered LegalTech Platform",
    duration: "October 2025 – January 2026",
    highlights: [
      "Built production-grade LegalTech platform.",
      "Enabled AI-powered legal queries.",
      "Added role-based lawyer discovery.",
      "Engineered real-time AI chat using WebSockets with sub-second latency.",
      "Designed RAG pipelines with vector search.",
      "Implemented LLM routing for grounded responses.",
      "Built indexed multi-criteria search systems."
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "ChromaDB", "OpenAI API", "WebSockets", "Cloudinary", "RAG Pipeline"]
  },
  {
    title: "Recrut — AI-Native Hiring Platform",
    duration: "November 2025 – January 2026",
    highlights: [
      "Engineered distributed Node.js code runner with ephemeral Docker and kernel isolation.",
      "Enabled secure untrusted execution.",
      "Built sliding-window ring buffers for gaze streams.",
      "Reduced false alerts in monitoring systems.",
      "Built semaphore-throttled task queues for scalable YOLO inference throughput.",
      "Engineered Monaco-based IDE with custom language servers and real-time validation."
    ],
    tech: ["React", "Electron", "Node.js", "Express.js", "Prisma", "Computer Vision", "Generative AI", "Docker", "Zod", "JWT"]
  },
  {
    title: "Real-Time Event-Driven Attendance Engine",
    duration: "December 2025 – January 2026",
    highlights: [
      "Designed eventually consistent ingestion pipelines.",
      "Minimized latency during burst traffic.",
      "Architected fault-tolerant WebSocket layer.",
      "Implemented custom heartbeat systems and graceful connection draining."
    ],
    tech: ["Node.js", "Express.js", "MongoDB", "WebSockets", "REST APIs", "JWT", "Asynchronous Architecture"]
  },
  {
    title: "Cinepolis API Security Research",
    duration: "September 2025 – October 2025",
    highlights: [
      "Conducted controlled MITM simulations.",
      "Assessed API integrity and transport security.",
      "Discovered backend validation flaw.",
      "Responsibly disclosed security issue in Cinepolis India booking system."
    ],
    tech: ["Puppeteer.js", "Node.js", "Postman"]
  },
  {
    title: "Eagle View — Stock Market App",
    duration: "September 2024 – September 2025",
    highlights: [
      "Designed low-latency stock market dashboard.",
      "Processed live stock feeds in real time.",
      "Deployed cloud-native services on AWS.",
      "Used Kubernetes for scalable operations.",
      "Implemented RAG pipelines with LLMs and NLP."
    ],
    tech: ["RAG Pipeline", "Kubernetes", "React", "MongoDB", "AWS", "Express.js", "LLMs", "Computer Vision", "NLP"]
  }
];

export function ProjectsGrid() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="mb-20">
      <h3 className="text-3xl font-bold mb-10 text-white/90 flex items-center gap-3">
        <FolderGit2 className="text-[#FF6B35]" /> <TextGenerateEffect words="Featured Projects" duration={0.8} filter={false} />
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {projects.map((proj, i) => (
          <div 
            key={i} 
            className="relative group p-2 h-full"
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <AnimatePresence>
              {hoveredIndex === i && (
                <motion.span
                  className="absolute inset-0 h-full w-full bg-[#FF6B35]/10 rounded-3xl block z-0 overflow-hidden"
                  layoutId="hoverBackground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: 0.15 } }}
                  exit={{ opacity: 0, transition: { duration: 0.15, delay: 0.2 } }}
                >
                  <Meteors number={10} />
                </motion.span>
              )}
            </AnimatePresence>
            
            <div className="flex flex-col bg-[#111] border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm relative z-10 h-full transition-colors group-hover:border-[#FF6B35]/30">
              <div className="mb-4">
                <h4 className="text-xl font-bold text-white/90 mb-2 leading-tight">
                  {proj.title}
                </h4>
                <div className="text-white/50 text-sm font-semibold tracking-wider uppercase">{proj.duration}</div>
              </div>
              
              <ul className="list-disc list-outside ml-5 space-y-1.5 text-white/70 mb-6 flex-grow text-sm">
                {proj.highlights.map((h, j) => (
                  <li key={j} className="pl-1 leading-relaxed">{h}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/10">
                {proj.tech.map((t, j) => (
                  <span key={j} className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-gradient-to-r from-white/5 to-transparent text-white/60 border border-white/10 group-hover:border-[#FF6B35]/20 group-hover:text-[#FF6B35] transition-colors">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
