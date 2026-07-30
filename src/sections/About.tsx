'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { User, Eye, Rocket, Shield } from 'lucide-react';
import { PERSONAL_INFO } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function About() {
  const values = [
    {
      title: 'Business-First Code',
      desc: 'Software must solve real-world problems. We code to optimize workflows, increase speed, and boost revenue.',
      icon: <Rocket className="w-5 h-5 text-blue-600 dark:text-violet-400" />
    },
    {
      title: 'Design Excellence',
      desc: 'First impressions matter. We construct premium visual identities that look state-of-the-art and feel extremely solid.',
      icon: <Eye className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
    },
    {
      title: 'Full Transparency',
      desc: 'Open channels of alignment. We work with clients side-by-side using structured changelogs and milestones.',
      icon: <Shield className="w-5 h-5 text-indigo-600 dark:text-fuchsia-400" />
    }
  ];

  return (
    <section 
      id="about" 
      className="py-24 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Section Title */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-20px' }}
          variants={FADE_IN_VARIANTS}
          className="space-y-4 text-center"
        >
          <div className="inline-flex items-center space-x-2 text-blue-600 dark:text-violet-400 font-mono text-sm uppercase tracking-wider">
            <User size={16} />
            <span>Storytelling Layout</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Who is Amos Anand?
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Narrative Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Story block */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            variants={FADE_IN_VARIANTS}
            className="lg:col-span-5 p-8 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white font-sans">
                The Journey of a Builder
              </h3>
              <p className="text-slate-605 dark:text-zinc-400 leading-relaxed text-xs md:text-sm">
                I am a Software Engineer and Entrepreneur based in Ranchi, Jharkhand, India. My programming roots began in core computer engineering, which naturally evolved into creating software for local businesses.
              </p>
              <p className="text-slate-605 dark:text-zinc-400 leading-relaxed text-xs md:text-sm">
                This philosophy led me to create the **Garage ERP** system at Shivam Automobiles, replacing manual papers with automations, and to eventually found **Built By Amos** (https://builtbyamos.in). Today, I work at the intersection of full-stack engineering, custom SaaS dashboard creation, and autonomous AI-agent workflows.
              </p>
            </div>

            {/* Quote block */}
            <div className="pt-4 border-t border-blue-100 dark:border-zinc-850">
              <blockquote className="italic text-slate-700 dark:text-zinc-300 text-xs md:text-sm border-l-2 border-blue-600 dark:border-violet-500 pl-4">
                "I don't just build websites. I build digital assets that optimize operations and scale brands."
              </blockquote>
            </div>
          </motion.div>

          {/* Portrait Image Block */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            variants={FADE_IN_VARIANTS}
            className="lg:col-span-4 rounded-3xl overflow-hidden border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all relative aspect-[3/4] lg:aspect-auto min-h-[350px] lg:min-h-[400px] flex"
          >
            <img 
              src="/assets/MainAuthor.png" 
              alt="Amos Anand portrait" 
              className="w-full h-full object-cover object-top hover:scale-103 transition-transform duration-500"
            />
            {/* Soft overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5 text-white space-y-0.5">
              <h4 className="font-bold text-base font-sans">Amos Anand</h4>
              <p className="text-[10px] text-blue-400 font-mono">Software Engineer & Founder</p>
            </div>
          </motion.div>

          {/* Quick info panel */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            variants={FADE_IN_VARIANTS}
            className="lg:col-span-3 p-8 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-sans">
                Philosophy
              </h3>
              <p className="text-slate-650 dark:text-zinc-450 text-xs leading-relaxed">
                To build high-performing, light-weight, and design-first applications. I aim to bridge the gap between complex backend systems and clean, beautiful interfaces.
              </p>
            </div>

            <div className="space-y-2.5 pt-6 border-t border-blue-100 dark:border-zinc-850 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400 dark:text-zinc-505 font-mono text-[10px] uppercase">Location</span>
                <span className="text-slate-800 dark:text-zinc-200 font-semibold">Ranchi, India</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 dark:text-zinc-505 font-mono text-[10px] uppercase">Focus</span>
                <span className="text-slate-800 dark:text-zinc-200 font-semibold">SaaS & AI Systems</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 dark:text-zinc-505 font-mono text-[10px] uppercase">Agency</span>
                <span className="text-blue-600 dark:text-violet-400 font-semibold hover:underline"><a href={PERSONAL_INFO.agencyUrl} target="_blank" rel="noreferrer" className="cursor-none">Built By Amos</a></span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Values column */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((val, idx) => (
            <motion.div
              key={val.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all space-y-3"
            >
              <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-zinc-800 w-fit border border-blue-100/50 dark:border-zinc-850">
                {val.icon}
              </div>
              <h4 className="font-bold text-base text-slate-800 dark:text-zinc-100">
                {val.title}
              </h4>
              <p className="text-xs text-slate-550 dark:text-zinc-450 leading-relaxed">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
