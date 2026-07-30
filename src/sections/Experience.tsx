'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Tag } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Experience() {
  return (
    <section 
      id="experience" 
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
          <div className="inline-flex items-center space-x-2 text-blue-600 dark:text-violet-400 font-mono text-sm uppercase tracking-wider">
            <Briefcase size={16} />
            <span>Career Timeline</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Professional Experience
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Experience Timeline Entries */}
        <div className="relative border-l border-blue-150 dark:border-zinc-800 max-w-4xl mx-auto pl-6 md:pl-8 space-y-12">
          {EXPERIENCE_TIMELINE.map((exp, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              transition={{ delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full border-4 border-white dark:border-zinc-950 bg-blue-600 dark:bg-violet-650 group-hover:scale-125 transition-transform" />

              {/* Card content */}
              <div className="p-6 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all space-y-4">
                
                {/* Header detail */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-blue-50 dark:border-zinc-850 pb-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-violet-400 transition-colors">
                      {exp.role}
                    </h3>
                    <span className="text-sm text-blue-600 dark:text-violet-400 font-medium">
                      {exp.company}
                    </span>
                  </div>
                  <div className="flex flex-col md:items-end text-xs text-slate-500 dark:text-zinc-500 font-mono">
                    <span className="flex items-center">
                      <Calendar size={12} className="mr-1" />
                      {exp.period}
                    </span>
                    <span className="flex items-center mt-1">
                      <MapPin size={12} className="mr-1" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Description bullet points */}
                <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-zinc-400 text-sm leading-relaxed">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="pl-1">
                      <span className="ml-1">{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                {exp.skills && exp.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center px-2.5 py-1 rounded-lg bg-blue-50/50 dark:bg-zinc-900 border border-blue-100/50 dark:border-zinc-850 text-xs text-blue-600 dark:text-zinc-400 hover:border-blue-300 dark:hover:border-violet-500/20 transition-all"
                      >
                        <Tag size={10} className="mr-1" />
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
