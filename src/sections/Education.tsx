'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Award, Calendar, ExternalLink, X } from 'lucide-react';
import { EDUCATION_TIMELINE, CERTIFICATIONS } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  image?: string;
}

export default function Education() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section 
      id="education" 
      className="py-24 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
        
        {/* Left Column: Education Timeline */}
        <div className="lg:col-span-5 space-y-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            variants={FADE_IN_VARIANTS}
            className="space-y-4"
          >
            <div className="inline-flex items-center space-x-2 text-blue-600 dark:text-violet-400 font-mono text-sm uppercase tracking-wider">
              <GraduationCap size={16} />
              <span>Academics</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
              Education
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full" />
          </motion.div>

          <div className="relative border-l border-blue-150 dark:border-zinc-800 pl-6 space-y-8">
            {EDUCATION_TIMELINE.map((edu, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-20px' }}
                variants={FADE_IN_VARIANTS}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full border-4 border-white dark:border-zinc-950 bg-blue-600 dark:bg-cyan-400" />
                
                <div className="space-y-2">
                  <span className="inline-flex items-center text-xs font-mono text-slate-500">
                    <Calendar size={12} className="mr-1" />
                    {edu.period}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <h4 className="text-sm text-blue-600 dark:text-violet-400 font-medium">
                    {edu.institution}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Certifications Showcase */}
        <div className="lg:col-span-7 space-y-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            variants={FADE_IN_VARIANTS}
            className="space-y-4"
          >
            <div className="inline-flex items-center space-x-2 text-cyan-600 dark:text-cyan-400 font-mono text-sm uppercase tracking-wider">
              <Award size={16} />
              <span>Credentials</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
              Certifications
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full" />
          </motion.div>

          {/* Grid of Certs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-20px' }}
                variants={FADE_IN_VARIANTS}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedCert(cert)}
                className="p-5 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-violet-500/30 transition-all flex flex-col justify-between cursor-none space-y-4 group"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                    {cert.issuer}
                  </span>
                  <h3 className="font-bold text-sm text-slate-800 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-violet-400 transition-colors">
                    {cert.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between text-xs pt-2 border-t border-blue-100 dark:border-zinc-850">
                  <span className="text-slate-500">{cert.date}</span>
                  <span className="text-blue-600 dark:text-violet-400 font-medium group-hover:underline flex items-center">
                    Preview
                    <ExternalLink size={10} className="ml-1" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Credential Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-none"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl bg-white dark:bg-zinc-950 border border-blue-100 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-2xl relative z-10 flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 bg-blue-50 dark:bg-zinc-900 hover:bg-blue-100 dark:hover:bg-zinc-800 rounded-full text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-white transition-colors cursor-none z-20"
              >
                <X size={18} />
              </button>

              {/* Certificate Image Frame */}
              <div className="relative w-full aspect-[4/3] bg-blue-50/30 dark:bg-zinc-900 flex flex-col items-center justify-center p-8 border-b border-blue-100 dark:border-zinc-900 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-cyan-500/10 opacity-30 pointer-events-none" />
                
                {/* Visual Certificate Mockup */}
                <div className="w-full max-w-sm border-2 border-blue-200 dark:border-violet-500/30 rounded-xl p-6 bg-white dark:bg-zinc-950 relative shadow-xl text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-violet-900/60 border border-blue-200 dark:border-violet-500/40 mx-auto flex items-center justify-center text-blue-600 dark:text-violet-400">
                    <Award size={24} />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-widest text-slate-400 dark:text-zinc-500 font-mono">Certificate of Achievement</span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">{selectedCert.title}</h3>
                    <p className="text-xs text-slate-600 dark:text-zinc-400">Issued by <span className="text-blue-600 dark:text-violet-400 font-semibold">{selectedCert.issuer}</span></p>
                  </div>
                  <div className="pt-4 border-t border-blue-100 dark:border-zinc-900 flex justify-between items-center text-[9px] text-slate-500 dark:text-zinc-500 font-mono">
                    <span>Date: {selectedCert.date}</span>
                    <span>ID: ACM-{Math.floor(100000 + Math.random() * 900000)}</span>
                  </div>
                </div>
              </div>

              {/* Details text */}
              <div className="p-6 space-y-2 bg-blue-50/10 dark:bg-zinc-905/40">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{selectedCert.title}</h3>
                <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  Verified certification issued by {selectedCert.issuer}. Focuses on advanced software engineering methodologies, validation checks, and production deployment standards.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
