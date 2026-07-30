'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Layers, Cpu, Search, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

// Map string identifiers to Lucide icons
const ICON_MAP: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-6 h-6 text-blue-600 dark:text-violet-400" />,
  Layers: <Layers className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />,
  Cpu: <Cpu className="w-6 h-6 text-indigo-650 dark:text-fuchsia-400" />,
  Search: <Search className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
};

export default function Services() {
  return (
    <section 
      id="services" 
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
          <div className="inline-flex items-center space-x-2 text-blue-600 dark:text-fuchsia-400 font-mono text-sm uppercase tracking-wider">
            <Layers size={16} />
            <span>Consulting Solutions</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Professional Services
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((srv, idx) => (
            <motion.div
              key={srv.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="p-8 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-violet-500/20 transition-all flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                {/* Header: Icon & Title */}
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-2xl bg-blue-50 dark:bg-zinc-950/60 w-fit border border-blue-100/50 dark:border-zinc-850">
                    {ICON_MAP[srv.icon]}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white font-sans">
                    {srv.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {srv.description}
                </p>
              </div>

              {/* Sub features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-blue-100 dark:border-zinc-850 text-xs">
                {srv.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-center space-x-2 text-slate-700 dark:text-zinc-300">
                    <CheckCircle2 size={12} className="text-blue-500 dark:text-cyan-400 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
