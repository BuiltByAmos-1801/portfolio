'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, Bookmark, BookOpen, Wrench, Focus } from 'lucide-react';
import lifeOsData from '@/data/life-os.json';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

interface LifeOsDataSchema {
  status: string;
  building: { title: string; description: string; link: string };
  currentGoals: string[];
  learning: string[];
  focusAreas: string[];
  books: { title: string; author: string; status: string }[];
  courses: { title: string; provider: string; status: string }[];
  favoriteTools: string[];
}

export default function LifeOS() {
  const data = lifeOsData as LifeOsDataSchema;

  return (
    <section 
      id="life-os" 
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
            <Sparkles size={16} />
            <span>Digital Identity OS</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            My Life OS Dashboard
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Dynamic Bento Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Building Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              className="p-6 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 space-y-4"
            >
              <div className="flex justify-between items-center border-b border-blue-50 dark:border-zinc-850 pb-3">
                <span className="text-[10px] font-mono text-slate-450 dark:text-zinc-500 uppercase tracking-wider">Current Focus</span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 dark:bg-emerald-500/10 text-blue-600 dark:text-emerald-450 font-mono text-[9px] font-bold uppercase tracking-wider animate-pulse animate-duration-1000">
                  Active
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Building: {data.building.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {data.building.description}
                </p>
                <a 
                  href={data.building.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center text-xs text-blue-600 dark:text-violet-400 font-bold hover:underline pt-2 cursor-none"
                >
                  Visit Building Portal &rarr;
                </a>
              </div>
            </motion.div>

            {/* Active Goals */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              className="p-6 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 space-y-4"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase font-mono tracking-wider border-b border-blue-50 dark:border-zinc-850 pb-2 flex items-center">
                <Focus className="w-4 h-4 text-blue-600 dark:text-violet-400 mr-2" />
                Active Goals
              </h3>
              <div className="space-y-3">
                {data.currentGoals.map((goal, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700 dark:text-zinc-300">
                    <CheckCircle2 size={14} className="text-cyan-500 dark:text-cyan-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{goal}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Learning Queue */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              className="p-6 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 space-y-4"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase font-mono tracking-wider border-b border-blue-50 dark:border-zinc-850 pb-2 flex items-center">
                <BookOpen className="w-4 h-4 text-cyan-600 dark:text-cyan-400 mr-2" />
                Learning Queue
              </h3>
              <div className="space-y-3">
                {data.learning.map((learn, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700 dark:text-zinc-300">
                    <CheckCircle2 size={14} className="text-blue-500 dark:text-violet-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{learn}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Right Column */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Reading Catalog */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              className="p-6 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 space-y-4"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase font-mono tracking-wider border-b border-blue-50 dark:border-zinc-850 pb-2 flex items-center">
                <Bookmark className="w-4 h-4 text-indigo-650 dark:text-fuchsia-400 mr-2" />
                Reading Catalog
              </h3>
              <div className="space-y-3">
                {data.books.map((book, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs border-b border-blue-50 dark:border-zinc-850/50 pb-2 last:border-0 last:pb-0">
                    <div>
                      <span className="font-bold text-slate-800 dark:text-zinc-200 block">{book.title}</span>
                      <span className="text-[10px] text-slate-500 dark:text-zinc-500 font-mono">by {book.author}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full font-mono text-[9px] font-bold uppercase ${
                      book.status === 'Reading'
                        ? 'bg-blue-100/50 text-blue-700 border border-blue-200/50 dark:bg-violet-900/40 dark:text-violet-300 dark:border-violet-800/30'
                        : 'bg-slate-100 text-slate-500 dark:bg-zinc-850 dark:text-zinc-500'
                    }`}>
                      {book.status}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Favorite Tools */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              className="p-6 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 space-y-4"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase font-mono tracking-wider border-b border-blue-50 dark:border-zinc-850 pb-2 flex items-center">
                <Wrench className="w-4 h-4 text-emerald-600 dark:text-emerald-450 mr-2" />
                Preferred Toolset
              </h3>
              <div className="flex flex-wrap gap-2 pt-2">
                {data.favoriteTools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 bg-blue-50/50 dark:bg-zinc-950/60 border border-blue-100/50 dark:border-zinc-850 rounded-lg text-xs font-mono text-blue-600 dark:text-zinc-400 hover:border-blue-300 dark:hover:border-violet-500/20 transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Focus Columns */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              className="p-6 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 space-y-4"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase font-mono tracking-wider border-b border-blue-50 dark:border-zinc-850 pb-2 flex items-center">
                <Focus className="w-4 h-4 text-cyan-600 dark:text-cyan-400 mr-2" />
                Focus Columns
              </h3>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {data.focusAreas.map((area, idx) => (
                  <div 
                    key={idx}
                    className="p-3 bg-blue-50/30 dark:bg-zinc-950/60 border border-blue-100/30 dark:border-zinc-850 rounded-xl text-center text-xs font-bold text-slate-800 dark:text-zinc-300"
                  >
                    {area}
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
