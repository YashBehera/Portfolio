"use client";

import { Wrench, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { TextGenerateEffect } from "@/components/ui/TextGenerateEffect";

export function SkillsBento() {
  return (
    <div className="mb-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Technical Skills Column (Takes up 2 cols on lg) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <h3 className="text-3xl font-bold text-white/90 flex items-center gap-3">
            <Wrench className="text-[#FF6B35]" /> <TextGenerateEffect words="Technical Skills" filter={false} duration={0.8} />
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Box 1 */}
            <motion.div whileHover={{ scale: 1.02 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-colors hover:bg-white/10 hover:border-[#FF6B35]/30">
              <h4 className="text-[#FFFACD] font-bold mb-4">Programming Languages</h4>
              <div className="flex flex-wrap gap-2">
                {["C/C++", "JavaScript", "HTML/CSS", "Solidity"].map(skill => (
                  <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80 text-sm hover:text-[#FF6B35] transition-colors">{skill}</span>
                ))}
              </div>
            </motion.div>

            {/* Box 2 */}
            <motion.div whileHover={{ scale: 1.02 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-colors hover:bg-white/10 hover:border-[#FF6B35]/30">
              <h4 className="text-[#FFFACD] font-bold mb-4">Frameworks & Backend</h4>
              <div className="flex flex-wrap gap-2">
                {["React", "Node.js", "Express.js", "Spring Boot", "Spring Data JPA", "Spring Security", "Maven"].map(skill => (
                  <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80 text-sm hover:text-[#FF6B35] transition-colors">{skill}</span>
                ))}
              </div>
            </motion.div>

            {/* Box 3 */}
            <motion.div whileHover={{ scale: 1.02 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-colors hover:bg-white/10 hover:border-[#FF6B35]/30">
              <h4 className="text-[#FFFACD] font-bold mb-4">AI / Computer Vision</h4>
              <div className="flex flex-wrap gap-2">
                {["OpenCV", "YOLO", "LLMs", "NLP", "Generative AI"].map(skill => (
                  <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80 text-sm hover:text-[#FF6B35] transition-colors">{skill}</span>
                ))}
              </div>
            </motion.div>

            {/* Box 4 */}
            <motion.div whileHover={{ scale: 1.02 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-colors hover:bg-white/10 hover:border-[#FF6B35]/30">
              <h4 className="text-[#FFFACD] font-bold mb-4">Databases</h4>
              <div className="flex flex-wrap gap-2">
                {["MySQL", "MongoDB", "Google Firebase"].map(skill => (
                  <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80 text-sm hover:text-[#FF6B35] transition-colors">{skill}</span>
                ))}
              </div>
            </motion.div>
            
            {/* Box 5 (Full width in this inner grid) */}
            <motion.div whileHover={{ scale: 1.02 }} className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-colors hover:bg-white/10 hover:border-[#FF6B35]/30">
              <h4 className="text-[#FFFACD] font-bold mb-4">Tools & Operations</h4>
              <div className="flex flex-wrap gap-2">
                {["Git / GitHub", "Docker", "JWT Authentication", "NPM", "AWS", "Kubernetes", "API Testing", "CI/CD"].map(skill => (
                  <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80 text-sm hover:text-[#FF6B35] transition-colors">{skill}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Coursework Column */}
        <div className="flex flex-col gap-6">
          <h3 className="text-3xl font-bold text-white/90 flex items-center gap-3">
            <BookOpen className="text-[#FF6B35]" /> <TextGenerateEffect words="Coursework" filter={false} duration={0.8} />
          </h3>
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-white/10 to-transparent border border-white/10 rounded-2xl p-6 h-full backdrop-blur-sm hover:border-[#FF6B35]/30 transition-colors"
          >
            <div className="space-y-8">
              <div>
                <h4 className="text-[#FFFACD] font-bold mb-3 border-b border-white/10 pb-2">Core Computer Science</h4>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li>• Data Structures & Algorithms</li>
                  <li>• Operating Systems</li>
                  <li>• Database Management Systems</li>
                  <li>• Computer Networks</li>
                  <li>• Blockchain</li>
                </ul>
              </div>

              <div>
                <h4 className="text-[#FFFACD] font-bold mb-3 border-b border-white/10 pb-2">Web & Systems Engineering</h4>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li>• Frontend & Backend Development</li>
                  <li>• MERN Stack</li>
                  <li>• RESTful APIs</li>
                  <li>• System Design</li>
                </ul>
              </div>

              <div>
                <h4 className="text-[#FFFACD] font-bold mb-3 border-b border-white/10 pb-2">DevOps & Cloud</h4>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li>• CI/CD Pipelines</li>
                  <li>• Docker</li>
                  <li>• AWS</li>
                  <li>• Kubernetes Basics</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
