'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Flag, Shield } from 'lucide-react';
import { GOALS_ROADMAP } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const ICON_MAP = [
  <Compass key={0} className="w-5 h-5 text-blue-600 dark:text-violet-400" />,
  <Flag key={1} className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
  <Target key={2} className="w-5 h-5 text-indigo-650 dark:text-fuchsia-400" />,
  <Shield key={3} className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
];

export default function Goals() {
  return (
    <section 
      id="goals" 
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
          <div className="inline-flex items-center space-x-2 text-blue-650 dark:text-cyan-400 font-mono text-sm uppercase tracking-wider">
            <Target size={16} />
            <span>Roadmap Targets</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Future Goals & Vision
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Goals bento list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GOALS_ROADMAP.map((item, idx) => (
            <motion.div
              key={item.year}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all flex flex-col justify-between min-h-[250px]"
            >
              <div className="space-y-4">
                {/* Year tag & Icon */}
                <div className="flex items-center justify-between border-b border-blue-50 dark:border-zinc-850 pb-2">
                  <span className="font-mono text-2xl font-black text-blue-600 dark:text-violet-400">
                    {item.year}
                  </span>
                  <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-zinc-950/60 border border-blue-100/50 dark:border-zinc-850 shrink-0">
                    {ICON_MAP[idx]}
                  </div>
                </div>

                {/* Personal Goal */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 dark:text-zinc-500">Personal Objectives</span>
                  <p className="text-xs text-slate-800 dark:text-zinc-200 leading-relaxed font-bold">
                    {item.personal}
                  </p>
                </div>

                {/* Company Goal */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 dark:text-zinc-500">Built By Amos Agency</span>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {item.company}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-blue-50 dark:border-zinc-850 text-[10px] text-slate-400 dark:text-zinc-500 font-mono flex justify-between items-center">
                <span>TARGET // ACTIVE</span>
                <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-violet-500 animate-pulse" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
