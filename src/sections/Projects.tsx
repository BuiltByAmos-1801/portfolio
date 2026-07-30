'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ArrowRight, Play, X, BarChart } from 'lucide-react';
import { Github } from '@/components/BrandIcons';
import { PROJECTS, ProjectItem } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Projects() {
  const [filter, setFilter] = useState<'All' | 'SaaS' | 'AI & Automation' | 'Web Apps' | 'Client Work'>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories: ('All' | 'SaaS' | 'AI & Automation' | 'Web Apps' | 'Client Work')[] = [
    'All', 'SaaS', 'AI & Automation', 'Web Apps', 'Client Work'
  ];

  const filteredProjects = PROJECTS.filter((proj) => {
    if (filter === 'All') return true;
    return proj.category === filter;
  });

  return (
    <section 
      id="projects" 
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
            <span>Case Studies</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Featured Projects
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Categories Tabs Filter */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all border cursor-none ${
                filter === cat
                  ? 'bg-blue-600 border-blue-500 text-white shadow shadow-blue-500/10 dark:bg-violet-600 dark:border-violet-500'
                  : 'bg-white/50 dark:bg-zinc-900/40 border-blue-100/50 dark:border-zinc-850 text-slate-650 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-white hover:border-blue-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                layout
                key={proj.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-350 dark:hover:border-violet-500/30 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  {/* Category and Icon */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-violet-900/45 text-blue-600 dark:text-violet-300 font-mono text-[9px] font-bold uppercase border border-blue-100/50 dark:border-violet-850/45">
                      {proj.category}
                    </span>
                    {proj.featured && (
                      <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-mono flex items-center">
                        <span className="w-1.5 h-1.5 bg-blue-500 dark:bg-cyan-400 rounded-full mr-1 animate-pulse" />
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-500 font-medium">
                      {proj.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                    {proj.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Key Metrics */}
                  {proj.metrics && proj.metrics.length > 0 && (
                    <div className="p-3 bg-blue-50/50 dark:bg-zinc-950/40 rounded-xl border border-blue-100/30 dark:border-zinc-850/50 flex items-center space-x-2 text-[10px] text-blue-600 dark:text-violet-300 font-mono">
                      <BarChart size={12} className="text-blue-500 dark:text-violet-400 shrink-0" />
                      <span>{proj.metrics[0]}</span>
                    </div>
                  )}

                  {/* Button */}
                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="w-full py-2.5 rounded-xl border border-blue-100/50 dark:border-zinc-850 bg-white/60 dark:bg-zinc-900/40 hover:bg-blue-50 dark:hover:bg-zinc-850 text-slate-700 hover:text-blue-600 dark:text-zinc-300 dark:hover:text-white font-bold text-xs transition-all flex items-center justify-center space-x-1 cursor-none"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Case Study Full Screen Modal Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-none"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-3xl bg-white dark:bg-zinc-950 border border-blue-100 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-2xl relative z-10 max-h-[85vh] flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-blue-100 dark:border-zinc-850 flex items-center justify-between bg-blue-50/20 dark:bg-zinc-900/40">
                <div>
                  <span className="text-[10px] font-bold font-mono uppercase tracking-widest text-blue-600 bg-blue-100/40 dark:text-violet-400 dark:bg-violet-950/30 px-2 py-0.5 rounded border border-blue-200/50 dark:border-violet-900/40">
                    Case Study
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 bg-blue-50 dark:bg-zinc-900 hover:bg-blue-100 dark:hover:bg-zinc-800 rounded-full text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-white transition-colors cursor-none"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable details body */}
              <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm">
                
                {/* Outline metrics bento */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {selectedProject.metrics.map((metric, mIdx) => (
                    <div 
                      key={mIdx}
                      className="p-3 bg-blue-50/30 dark:bg-zinc-900/40 border border-blue-100/40 dark:border-zinc-850 rounded-xl text-center"
                    >
                      <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Metric {mIdx + 1}</span>
                      <span className="text-sm font-bold text-blue-600 dark:text-cyan-400 font-mono mt-1 block">{metric}</span>
                    </div>
                  ))}
                </div>

                {/* Problem */}
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-900 dark:text-white flex items-center">
                    <span className="w-1.5 h-3 bg-red-500 rounded mr-2" />
                    The Problem
                  </h4>
                  <p className="text-slate-650 dark:text-zinc-400 leading-relaxed pl-4">
                    {selectedProject.problem}
                  </p>
                </div>

                {/* Solution */}
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-900 dark:text-white flex items-center">
                    <span className="w-1.5 h-3 bg-emerald-500 rounded mr-2" />
                    The Solution
                  </h4>
                  <p className="text-slate-650 dark:text-zinc-400 leading-relaxed pl-4">
                    {selectedProject.solution}
                  </p>
                </div>

                {/* Technology list */}
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-900 dark:text-white">
                    Engineered Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2 pl-4">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-blue-50/50 dark:bg-zinc-900 border border-blue-100/40 dark:border-zinc-800 rounded-lg text-xs font-mono text-blue-600 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-4 border-t border-blue-100 dark:border-zinc-850 bg-blue-50/20 dark:bg-zinc-900/40 flex items-center justify-between gap-4">
                <div className="flex space-x-2">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-blue-50 hover:bg-blue-100 dark:bg-zinc-900 dark:hover:bg-zinc-850 border border-blue-100 dark:border-zinc-800 text-blue-600 dark:text-zinc-300 hover:text-blue-700 dark:hover:text-white font-semibold text-xs rounded-xl flex items-center space-x-1.5 cursor-none"
                    >
                      <Github size={14} />
                      <span>Code repository</span>
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-500 dark:bg-violet-600 dark:hover:bg-violet-500 text-white font-semibold text-xs rounded-xl flex items-center space-x-1.5 cursor-none"
                    >
                      <Play size={12} fill="white" />
                      <span>Launch live demo</span>
                    </a>
                  )}
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-white text-xs font-semibold transition-colors cursor-none"
                >
                  Close details
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
