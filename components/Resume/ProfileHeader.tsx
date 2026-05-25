"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { Meteors } from "@/components/ui/Meteors";
import { TextGenerateEffect } from "@/components/ui/TextGenerateEffect";

export function ProfileHeader() {
  return (
    <motion.div 
      whileHover={{ scale: 1.01 }}
      className="relative flex flex-col md:flex-row items-center justify-between gap-8 p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden group"
    >
      {/* Meteors Background Effect */}
      <Meteors number={20} />

      {/* Subtle hover gradient inspired by 21st.dev Magic UI Spotlight */}
      <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100" 
           style={{
             background: `radial-gradient(600px circle at 50% 50%, rgba(255,107,53,0.1), transparent 40%)`
           }} 
      />

      <div className="relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-2 tracking-tight bg-gradient-to-br from-[#FF6B35] to-[#FFFACD] bg-clip-text text-transparent">
          Yash Behera
        </h2>
        
        {/* Aceternity UI Text Generate Effect */}
        <div className="text-xl text-white/70 font-medium mb-6">
          <TextGenerateEffect words="Information Technology Undergraduate & Full Stack Developer" duration={0.8} />
        </div>

        <div className="flex flex-wrap gap-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:yashbehera25@gmail.com"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:text-[#FF6B35] transition-colors text-sm text-white/80 backdrop-blur-md"
          >
            <Mail size={16} />
            yashbehera25@gmail.com
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="tel:+919777653495"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:text-[#FF6B35] transition-colors text-sm text-white/80 backdrop-blur-md"
          >
            <Phone size={16} />
            +91-9777653495
          </motion.a>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/80 backdrop-blur-md"
          >
            <MapPin size={16} />
            Vellore, India
          </motion.div>
        </div>
      </div>
      
      <div className="flex gap-4 relative z-10 mt-4 md:mt-0">
        <motion.a
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          href="#"
          className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white/80 hover:text-[#FF6B35] backdrop-blur-md"
          title="LinkedIn"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.1, rotate: -5 }}
          whileTap={{ scale: 0.9 }}
          href="#"
          className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white/80 hover:text-[#FF6B35] backdrop-blur-md"
          title="GitHub"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
          </svg>
        </motion.a>
      </div>
    </motion.div>
  );
}
