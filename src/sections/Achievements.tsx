'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Target, Star, Check } from 'lucide-react';
import { ACHIEVEMENTS } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

interface CounterProps {
  value: string;
  suffix?: string;
}

function AnimatedCounter({ value, suffix }: CounterProps) {
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''), 10);
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView || isNaN(numericValue)) {
      setCount(numericValue || 0);
      return;
    }

    let start = 0;
    const end = numericValue;
    const duration = 1500;
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * (end - start) + start);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [isInView, numericValue]);

  return (
    <span ref={ref} className="font-mono text-4xl md:text-5xl font-black text-blue-600 dark:text-violet-400">
      {count}
      {suffix}
    </span>
  );
}

export default function Achievements() {
  const highlights = [
    { text: 'Founder of Built By Amos software agency', icon: <Target className="w-4 h-4 text-blue-650 dark:text-violet-450" /> },
    { text: 'Automated workflow operations for local automotive service chains', icon: <Check className="w-4 h-4 text-cyan-600 dark:text-cyan-400" /> },
    { text: 'Engineered multi-role ERP portals supporting 500+ users', icon: <Award className="w-4 h-4 text-indigo-650 dark:text-fuchsia-400" /> },
    { text: '5+ industry professional certifications (JUT, IBM, Infosys, Google)', icon: <Star className="w-4 h-4 text-emerald-600 dark:text-emerald-450" /> }
  ];

  return (
    <section 
      id="achievements" 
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
            <Award size={16} />
            <span>Milestones & Impact</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Achievements & Metrics
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Bento details grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Numerical Counters grid */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {ACHIEVEMENTS.map((ach, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-20px' }}
                variants={FADE_IN_VARIANTS}
                transition={{ delay: idx * 0.05 }}
                className="p-6 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 flex flex-col justify-center items-center text-center space-y-2"
              >
                <AnimatedCounter value={ach.value} suffix={ach.suffix} />
                <span className="text-xs font-mono text-slate-500 dark:text-zinc-500 uppercase tracking-wider block">
                  {ach.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Right panel: Achievements milestones bullets */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            variants={FADE_IN_VARIANTS}
            className="lg:col-span-5 p-8 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-sans border-b border-blue-100 dark:border-zinc-850 pb-3">
                Key Professional Milestones
              </h3>

              <div className="space-y-4">
                {highlights.map((hl, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-sm text-slate-700 dark:text-zinc-300">
                    <div className="p-1 rounded bg-blue-50 dark:bg-zinc-850 shrink-0 mt-0.5 border border-blue-100/50 dark:border-zinc-800">
                      {hl.icon}
                    </div>
                    <span className="leading-relaxed">{hl.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-blue-100 dark:border-zinc-850 text-xs text-slate-550 dark:text-zinc-500 font-mono flex items-center justify-between">
              <span>Updated: 2026</span>
              <span className="text-blue-600 dark:text-violet-400 font-sans font-semibold">Built By Amos agency</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
