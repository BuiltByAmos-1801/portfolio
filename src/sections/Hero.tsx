'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, ExternalLink, Terminal, Briefcase } from 'lucide-react';
import { PERSONAL_INFO } from '@/constants/portfolioData';

const TITLES = [
  'Software Engineer',
  'Full Stack Developer',
  'Web Developer',
  'Android Developer',
  'AI Developer',
  'Python Developer',
  'React Developer',
  'Next.js Developer',
  'Freelancer',
  'Founder of Built By Amos'
];

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);

  // Rotate title index every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % TITLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden px-6"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Introductions & CTAs */}
        <div className="lg:col-span-7 space-y-6 text-left order-2 lg:order-1">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 dark:bg-emerald-500/10 border border-blue-500/20 dark:border-emerald-500/30 text-blue-600 dark:text-emerald-455 text-xs font-semibold uppercase tracking-wider"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 dark:bg-emerald-400 animate-pulse" />
            <span>{PERSONAL_INFO.status}</span>
          </motion.div>

          {/* Heading Name */}
          <div className="space-y-2">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl md:text-6xl font-black font-sans tracking-tight text-slate-900 dark:text-white leading-tight"
            >
              Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-400">{PERSONAL_INFO.name}</span>
              <span className="block text-lg md:text-2xl font-bold text-slate-550 dark:text-zinc-400 mt-2 font-mono">
                Software Engineer & Full Stack Developer
              </span>
            </motion.h1>
          </div>

          {/* Rotating Text Area Area */}
          <div className="h-12 md:h-16 flex items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={titleIdx}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-xl md:text-3xl font-extrabold text-blue-600 dark:text-violet-400"
              >
                {TITLES[titleIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Bio tagline */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-slate-600 dark:text-zinc-400 text-base md:text-lg max-w-xl leading-relaxed"
          >
            {PERSONAL_INFO.tagline}
          </motion.p>

          {/* Call To Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            {/* View Projects */}
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 dark:from-violet-650 dark:to-cyan-500 dark:hover:from-violet-550 dark:hover:to-cyan-400 text-white font-semibold text-sm shadow-lg shadow-blue-500/10 hover:scale-105 transition-all duration-200 cursor-none flex items-center space-x-2"
            >
              <span>View Projects</span>
              <ArrowRight size={16} />
            </a>

            {/* Visit Built By Amos */}
            <a
              href={PERSONAL_INFO.agencyUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full border border-blue-100/60 dark:border-zinc-850 bg-white/70 dark:bg-zinc-900/50 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-zinc-800 dark:hover:text-white text-slate-700 dark:text-zinc-300 font-semibold text-sm hover:scale-105 transition-all duration-200 cursor-none flex items-center space-x-2"
            >
              <span>Visit Built By Amos</span>
              <ExternalLink size={14} className="opacity-75" />
            </a>

            {/* Download Resume */}
            <a
              href={PERSONAL_INFO.resumeUrl}
              download
              className="px-6 py-3 rounded-full border border-blue-100/60 dark:border-zinc-850 bg-white/70 dark:bg-zinc-900/50 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-zinc-800 dark:hover:text-white text-slate-700 dark:text-zinc-300 font-semibold text-sm hover:scale-105 transition-all duration-200 cursor-none flex items-center space-x-2"
            >
              <Download size={14} />
              <span>Resume</span>
            </a>
          </motion.div>

          {/* Currently building info */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex items-center space-x-6 text-xs text-slate-500 pt-6 border-t border-blue-100 dark:border-zinc-900"
          >
            <div className="flex items-center space-x-2">
              <Briefcase size={14} className="text-blue-600 dark:text-violet-500" />
              <span>Currently building: <a href={PERSONAL_INFO.agencyUrl} target="_blank" rel="noreferrer" className="text-blue-600 dark:text-violet-400 hover:underline cursor-none">Built By Amos</a></span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Visual Glowing Avatar */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', damping: 20 }}
            className="relative w-72 h-72 md:w-80 md:h-80"
          >
            {/* Pulsing ring overlays */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 to-cyan-400 dark:from-violet-650 dark:to-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse" />
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-blue-600 to-cyan-400 dark:from-violet-650 dark:to-cyan-500 rounded-[2.5rem] opacity-35 animate-pulse" style={{ animationDuration: '3s' }} />

            {/* Glowing Avatar Frame */}
            <div className="w-full h-full rounded-[2.5rem] bg-white/65 dark:bg-zinc-900/60 border border-white/80 dark:border-zinc-800 backdrop-blur-xl flex flex-col items-center justify-center p-8 relative overflow-hidden shadow-xl shadow-blue-500/5">
              
              {/* Decorative code tag */}
              <div className="absolute top-4 left-4 text-slate-350 dark:text-zinc-700 font-mono text-xs select-none">
                &lt;coder&gt;
              </div>
              <div className="absolute bottom-4 right-4 text-slate-350 dark:text-zinc-700 font-mono text-xs select-none">
                &lt;/coder&gt;
              </div>

              {/* Central Visual Graphic */}
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-100 via-indigo-100 to-cyan-100 dark:from-violet-950 dark:via-fuchsia-950 dark:to-cyan-950 flex items-center justify-center relative shadow-md shadow-blue-500/20 overflow-hidden border border-blue-200 dark:border-zinc-800">
                <img 
                  src="/assets/MainAuthorAmos.png" 
                  alt={PERSONAL_INFO.name} 
                  className="w-full h-full object-cover object-center"
                />
                <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-emerald-400 border-4 border-white dark:border-zinc-950 animate-bounce" />
              </div>

              {/* Subtitle Details */}
              <div className="text-center mt-6 space-y-1">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="text-xs text-blue-600 dark:text-violet-400 font-mono">
                  Founder @ Built By Amos
                </p>
                <div className="inline-flex items-center space-x-1.5 text-[10px] text-slate-500 dark:text-zinc-500 mt-2 font-mono uppercase bg-blue-50/50 dark:bg-zinc-950 px-2 py-0.5 rounded-full">
                  <span>Ranchi, IN</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 text-slate-400 dark:text-zinc-650 select-none">
        <span className="text-[10px] uppercase tracking-widest font-mono">Scroll</span>
        <div className="w-1.5 h-6 rounded-full border border-slate-200 dark:border-zinc-800 flex items-start justify-center p-0.5">
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-1 rounded-full bg-blue-600 dark:bg-violet-400" 
          />
        </div>
      </div>
    </section>
  );
}
