'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Autoplay rotation every 8 seconds
  useEffect(() => {
    const interval = setInterval(handleNext, 8000);
    return () => clearInterval(interval);
  }, []);

  const activeTestimonial = TESTIMONIALS[activeIdx];

  return (
    <section 
      id="testimonials" 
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
          <div className="inline-flex items-center space-x-2 text-blue-650 dark:text-violet-400 font-mono text-sm uppercase tracking-wider">
            <MessageSquare size={16} />
            <span>Client Endorsements</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            What Clients Say
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Testimonials Slider Body */}
        <div className="max-w-3xl mx-auto relative flex flex-col items-center">
          
          {/* Animated Quote Card */}
          <div className="w-full min-h-[220px] flex items-center justify-center p-8 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 relative">
            <Quote className="absolute top-6 left-6 text-blue-100 dark:text-zinc-800 w-16 h-16 pointer-events-none -z-10" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 text-center"
              >
                {/* Quote details */}
                <p className="text-base md:text-lg text-slate-700 dark:text-zinc-200 italic leading-relaxed font-serif">
                  "{activeTestimonial.quote}"
                </p>

                {/* Profile Detail */}
                <div className="flex items-center justify-center space-x-3">
                  <img 
                    src={activeTestimonial.avatar} 
                    alt={activeTestimonial.name} 
                    className="w-10 h-10 rounded-full object-cover border border-blue-500/30"
                  />
                  <div className="text-left">
                    <span className="font-bold text-sm text-slate-900 dark:text-zinc-100 block">
                      {activeTestimonial.name}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-zinc-500 font-mono block">
                      {activeTestimonial.role} @ <span className="text-blue-600 dark:text-violet-400 font-bold">{activeTestimonial.company}</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex space-x-3 mt-6">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full bg-white dark:bg-zinc-900 border border-blue-100 dark:border-zinc-850 text-slate-550 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-white cursor-none transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center space-x-1">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-2 h-2 rounded-full cursor-none transition-all ${
                    idx === activeIdx ? 'bg-blue-600 w-4 dark:bg-violet-500' : 'bg-blue-100 dark:bg-zinc-800'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-full bg-white dark:bg-zinc-900 border border-blue-100 dark:border-zinc-850 text-slate-550 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-white cursor-none transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
