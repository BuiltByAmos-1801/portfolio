'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Book, Coffee, Dumbbell, Code, Smile } from 'lucide-react';
import { LIFESTYLE_ROUTINE } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const ICON_MAP: Record<string, React.ReactNode> = {
  fitness: <Dumbbell className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
  work: <Code className="w-4 h-4 text-blue-650 dark:text-violet-400" />,
  learning: <Book className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />,
  life: <Smile className="w-4 h-4 text-indigo-650 dark:text-fuchsia-400" />
};

export default function Lifestyle() {
  return (
    <section 
      id="lifestyle" 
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
          <div className="inline-flex items-center space-x-2 text-blue-650 dark:text-fuchsia-400 font-mono text-sm uppercase tracking-wider">
            <Clock size={16} />
            <span>Habits & Operations</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Lifestyle & Routine
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Routine Timetable Grid */}
        <div className="max-w-3xl mx-auto space-y-4">
          {LIFESTYLE_ROUTINE.map((item, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={FADE_IN_VARIANTS}
              transition={{ delay: idx * 0.05 }}
              className="p-5 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center space-x-4">
                {/* Time Indicator */}
                <div className="px-3 py-1 bg-blue-50 dark:bg-zinc-950/60 border border-blue-100/50 dark:border-zinc-850 text-xs font-mono text-blue-600 dark:text-violet-400 font-bold rounded-lg shrink-0">
                  {item.time}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-zinc-150 flex items-center">
                    {item.activity}
                  </h3>
                  <p className="text-xs text-slate-550 dark:text-zinc-400 leading-relaxed mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Tag Category Icon */}
              <div className="flex items-center space-x-2 shrink-0 self-end sm:self-auto">
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-zinc-500">
                  {item.category}
                </span>
                <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-zinc-950/60 border border-blue-100/50 dark:border-zinc-850">
                  {ICON_MAP[item.category]}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
