'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Cpu, Laptop, HardDrive } from 'lucide-react';
import { WORKSPACE_SETUP } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const ICON_MAP: Record<string, React.ReactNode> = {
  Hardware: <Laptop className="w-5 h-5 text-blue-600 dark:text-violet-400" />,
  Software: <Cpu className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
  'Hosting & DB': <HardDrive className="w-5 h-5 text-indigo-650 dark:text-fuchsia-400" />
};

export default function Workspace() {
  return (
    <section 
      id="workspace" 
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
          <div className="inline-flex items-center space-x-2 text-blue-600 dark:text-cyan-400 font-mono text-sm uppercase tracking-wider">
            <Monitor size={16} />
            <span>Dev Environment</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Desk Setup & Workspace
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Workspace Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORKSPACE_SETUP.map((item, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-zinc-950/60 text-slate-500 dark:text-zinc-500 font-mono text-[9px] font-bold uppercase tracking-wider">
                    {item.type}
                  </span>
                  <div className="text-slate-400 dark:text-zinc-500">
                    {ICON_MAP[item.type] || <Monitor className="w-4 h-4 text-slate-400" />}
                  </div>
                </div>
                <h3 className="font-bold text-base text-slate-850 dark:text-zinc-100">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Decorative details */}
              <div className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono flex justify-between items-center pt-3 border-t border-blue-50 dark:border-zinc-850">
                <span>SETUP // 0{idx + 1}</span>
                <span className="text-blue-600 dark:text-cyan-400 font-semibold">ACTIVE</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
