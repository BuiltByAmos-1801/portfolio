'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Laptop, Code, Server, Database, Cpu, Briefcase, GitBranch, Terminal, Globe, 
  Layers, Settings, Award, Compass, Wind, Flame, Zap, CheckCircle2 
} from 'lucide-react';
import { SKILL_CATEGORIES, TECH_STACK } from '@/constants/portfolioData';

// Map icon strings to Lucide components
const ICON_MAP: Record<string, React.ReactNode> = {
  Layout: <Laptop className="w-5 h-5" />,
  Server: <Server className="w-5 h-5" />,
  Database: <Database className="w-5 h-5" />,
  Cpu: <Cpu className="w-5 h-5" />,
  Briefcase: <Briefcase className="w-5 h-5" />,
  Code: <Code className="w-4 h-4" />,
  Palette: <Award className="w-4 h-4" />,
  FileJson: <Terminal className="w-4 h-4" />,
  ShieldCheck: <CheckCircle2 className="w-4 h-4" />,
  Atom: <Layers className="w-4 h-4" />,
  Compass: <Compass className="w-4 h-4" />,
  Wind: <Wind className="w-4 h-4" />,
  Layers: <Globe className="w-4 h-4" />,
  Link: <Settings className="w-4 h-4" />,
  Binary: <Terminal className="w-4 h-4" />,
  Table: <Database className="w-4 h-4" />,
  Flame: <Flame className="w-4 h-4" />,
  GitBranch: <GitBranch className="w-4 h-4" />,
  Github: <Globe className="w-4 h-4" />,
  Terminal: <Terminal className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
};

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(SKILL_CATEGORIES[0].category);

  const selectedSkills = SKILL_CATEGORIES.find(cat => cat.category === activeCategory)?.skills || [];

  return (
    <section 
      id="skills" 
      className="py-24 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-20 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-20px' }}
          variants={FADE_IN_VARIANTS}
          className="space-y-4 text-center"
        >
          <div className="inline-flex items-center space-x-2 text-blue-600 dark:text-cyan-400 font-mono text-sm uppercase tracking-wider">
            <Cpu size={16} />
            <span>Capability Index</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Skills & Tech Stack
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Part 1: Interactive Skill Bars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Category Tabs list */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            variants={FADE_IN_VARIANTS}
            className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 lg:gap-3 pb-4 lg:pb-0"
          >
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setActiveCategory(cat.category)}
                className={`flex items-center space-x-3 px-5 py-3.5 rounded-xl border text-left font-semibold text-sm transition-all whitespace-nowrap cursor-none ${
                  activeCategory === cat.category
                    ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-650/10 dark:bg-violet-600 dark:border-violet-500'
                    : 'bg-white/50 dark:bg-zinc-900/40 border-blue-100/50 dark:border-zinc-850 hover:border-blue-300 dark:hover:border-zinc-700 text-slate-700 dark:text-zinc-300'
                }`}
              >
                <div className={`p-1.5 rounded-lg ${activeCategory === cat.category ? 'bg-blue-500 text-white dark:bg-violet-500' : 'bg-blue-50 dark:bg-zinc-800 text-blue-600 dark:text-zinc-400'}`}>
                  {ICON_MAP[cat.icon]}
                </div>
                <span>{cat.category}</span>
              </button>
            ))}
          </motion.div>

          {/* Skill items slider */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            variants={FADE_IN_VARIANTS}
            className="lg:col-span-8 p-8 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 min-h-[300px] flex flex-col justify-center space-y-6"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 font-sans border-b border-blue-100 dark:border-zinc-850 pb-3">
              {activeCategory} Proficiency
            </h3>

            <div className="space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  {selectedSkills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-bold text-slate-800 dark:text-zinc-200">{skill.name}</span>
                        <span className="font-mono text-blue-600 dark:text-violet-400 font-bold">{skill.level}%</span>
                      </div>
                      <div className="h-2 w-full bg-blue-50 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 dark:from-violet-600 dark:via-fuchsia-500 dark:to-cyan-400 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

        </div>

        {/* Part 2: Interactive Tech Stack Grid */}
        <div className="space-y-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            variants={FADE_IN_VARIANTS}
            className="text-center"
          >
            <h3 className="text-2xl font-bold text-slate-950 dark:text-zinc-200 font-mono">
              Technologies We Build With
            </h3>
            <p className="text-slate-500 dark:text-zinc-500 text-xs mt-1">
              Hover to reveal custom design highlights
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            variants={FADE_IN_VARIANTS}
            className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4"
          >
            {TECH_STACK.map((tech) => (
              <motion.div
                key={tech.name}
                whileHover={{ y: -5 }}
                className="p-4 rounded-xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-450 dark:hover:border-violet-500/30 flex items-center space-x-3 transition-all"
              >
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-zinc-800/60 text-blue-600 dark:text-violet-400 shrink-0">
                  {ICON_MAP[tech.icon] || <Code className="w-4 h-4" />}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-zinc-200">
                    {tech.name}
                  </div>
                  <div className="text-[9px] text-slate-500 dark:text-zinc-500 uppercase tracking-widest font-mono">
                    {tech.category}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
