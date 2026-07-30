'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Tag, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Background from '@/components/Background';
import CustomCursor from '@/components/CustomCursor';
import changelogData from '@/data/changelog.json';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

interface ChangelogItem {
  date: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
}

export default function ChangelogPage() {
  const items = changelogData as ChangelogItem[];

  return (
    <div className="relative min-h-screen text-slate-800 dark:text-zinc-100 flex flex-col justify-between overflow-hidden">
      <Background />
      <CustomCursor />
      <Navbar />

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 pt-32 pb-24 flex-1 w-full relative z-10">
        {/* Back Link */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={FADE_IN_VARIANTS}
          className="mb-8"
        >
          <Link 
            href="/" 
            className="inline-flex items-center space-x-2 text-sm text-slate-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-violet-400 transition-colors group cursor-none"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Portfolio</span>
          </Link>
        </motion.div>

        {/* Header Title */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={FADE_IN_VARIANTS}
          className="space-y-4 mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-black font-sans tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 dark:from-white dark:via-zinc-200 dark:to-zinc-400">
            Changelog & Milestones
          </h1>
          <p className="text-slate-600 dark:text-zinc-400 text-base max-w-2xl leading-relaxed">
            A chronological timeline detailing updates, SaaS project launches, freelance milestones, and agency developments from the desk of Amos Anand.
          </p>
        </motion.div>

        {/* Chronological Timeline */}
        <div className="relative border-l border-blue-150 dark:border-zinc-850 ml-4 md:ml-32 pl-6 md:pl-8 space-y-12">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              className="relative group"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full border-4 border-white dark:border-zinc-950 bg-blue-650 dark:bg-violet-500 shadow-md group-hover:scale-125 transition-transform" />

              {/* Date Column (Desktop position) */}
              <div className="hidden md:block absolute -left-36 top-1 text-right w-24 text-xs font-mono font-bold text-slate-500 dark:text-zinc-500 uppercase">
                {item.date}
              </div>

              {/* Card Container */}
              <div className="p-6 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all space-y-4">
                <div className="flex flex-col space-y-2">
                  {/* Category and Mobile Date */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-violet-900/40 text-blue-600 dark:text-violet-300 font-mono text-[9px] font-bold uppercase border border-blue-100/50 dark:border-violet-800/30">
                      {item.category}
                    </span>
                    <span className="md:hidden flex items-center text-slate-500 dark:text-zinc-500 font-mono">
                      <Calendar size={12} className="mr-1" />
                      {item.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center group-hover:text-blue-600 dark:group-hover:text-violet-400 transition-colors">
                    {item.title}
                    {idx === 0 && (
                      <Sparkles size={14} className="ml-2 text-blue-500 dark:text-cyan-400 animate-pulse" />
                    )}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>

                {/* Tags */}
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-blue-50 dark:border-zinc-850/50">
                    {item.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="inline-flex items-center text-xs text-slate-500 dark:text-zinc-500"
                      >
                        <Tag size={10} className="mr-1 text-blue-500 dark:text-violet-400" />
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
