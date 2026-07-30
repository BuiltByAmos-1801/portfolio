'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Briefcase, Workflow, Cpu, Rocket, Calendar } from 'lucide-react';
import { JOURNEY_TIMELINE } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const ICON_MAP: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-5 h-5 text-blue-600 dark:text-violet-400" />,
  BookOpen: <BookOpen className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
  Briefcase: <Briefcase className="w-5 h-5 text-indigo-650 dark:text-fuchsia-400" />,
  Workflow: <Workflow className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
  Cpu: <Cpu className="w-5 h-5 text-blue-500 dark:text-amber-400" />,
  Rocket: <Rocket className="w-5 h-5 text-rose-500 dark:text-rose-450" />
};

export default function Journey() {
  return (
    <section 
      id="journey" 
      className="py-24 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-20px' }}
          variants={FADE_IN_VARIANTS}
          className="space-y-4 text-center"
        >
          <div className="inline-flex items-center space-x-2 text-blue-650 dark:text-violet-400 font-mono text-sm uppercase tracking-wider">
            <Rocket size={16} />
            <span>Origins & Roadmap</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Journey & Story
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Timeline Path */}
        <div className="relative max-w-3xl mx-auto border-l border-blue-150 dark:border-zinc-800 pl-6 md:pl-8 space-y-12">
          {JOURNEY_TIMELINE.map((item, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              transition={{ delay: idx * 0.05 }}
              className="relative group"
            >
              {/* Timeline indicator dot with icon */}
              <div className="absolute -left-[45px] md:-left-[53px] top-1.5 w-10 h-10 rounded-full border-4 border-white dark:border-zinc-950 bg-blue-50 dark:bg-zinc-900 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                {ICON_MAP[item.icon] || <Calendar className="w-4 h-4 text-slate-400" />}
              </div>

              {/* Card Container */}
              <div className="p-6 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all space-y-3">
                <div className="flex items-center justify-between text-xs border-b border-blue-50 dark:border-zinc-850 pb-2">
                  <span className="font-mono text-blue-600 dark:text-violet-400 font-bold text-sm">
                    {item.year}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-450 dark:text-zinc-500 font-mono">
                    {item.subtitle}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
