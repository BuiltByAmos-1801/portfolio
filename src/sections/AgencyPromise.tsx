'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Laptop, Zap, Search, Code2, Clock, RotateCcw, HeartHandshake, Eye, X } from 'lucide-react';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

interface PromiseItem {
  title: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
}

export default function AgencyPromise() {
  const [activeBanner, setActiveBanner] = useState<'responsive' | 'corporate'>('responsive');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const banners = {
    responsive: {
      title: "Responsive Business Banner",
      path: "/assets/BuiltByAmos.png",
      tagline: "I Will Create A Professional Responsive Website For Your Business"
    },
    corporate: {
      title: "Corporate Website Banner",
      path: "/assets/BBA-services.png",
      tagline: "Professional Business Website — Modern • Responsive • SEO Friendly"
    }
  };

  const guarantees: PromiseItem[] = [
    {
      title: "Modern UI/UX",
      desc: "Stunning, high-end interfaces crafted to hook visitors and elevate your brand identity.",
      icon: <Laptop className="w-5 h-5" />,
      color: "text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/50"
    },
    {
      title: "Mobile Responsive",
      desc: "Fully fluid layouts designed to provide a perfect browsing experience on phones, tablets, and PCs.",
      icon: <ShieldCheck className="w-5 h-5" />,
      color: "text-indigo-650 dark:text-violet-400 bg-indigo-50 dark:bg-indigo-950/50"
    },
    {
      title: "Fast Loading Speed",
      desc: "Sub-second loading times driven by asset compression, clean structures, and Vercel edge networks.",
      icon: <Zap className="w-5 h-5" />,
      color: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50"
    },
    {
      title: "SEO Optimized & Ready",
      desc: "Semantic HTML5, descriptive meta tags, and structured schemas to make sure you rank on search engines.",
      icon: <Search className="w-5 h-5" />,
      color: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50"
    },
    {
      title: "Clean Production Code",
      desc: "Standardized TypeScript and responsive Tailwind CSS code structures built for longevity and scalability.",
      icon: <Code2 className="w-5 h-5" />,
      color: "text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-950/50"
    },
    {
      title: "Fast Delivery",
      desc: "Punctual development milestones and sprint updates ensuring projects go live exactly on schedule.",
      icon: <Clock className="w-5 h-5" />,
      color: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50"
    },
    {
      title: "Unlimited Revisions",
      desc: "Iterative feedback loops ensuring the final build matches your vision, design requirements, and goals.",
      icon: <RotateCcw className="w-5 h-5" />,
      color: "text-violet-600 dark:text-fuchsia-400 bg-violet-50 dark:bg-violet-950/50"
    },
    {
      title: "Lifetime Support",
      desc: "Post-deployment maintenance, hosting configuration, database backups, and scaling consultation.",
      icon: <HeartHandshake className="w-5 h-5" />,
      color: "text-cyan-600 dark:text-sky-400 bg-cyan-50 dark:bg-cyan-950/50"
    }
  ];

  return (
    <section 
      id="promise" 
      className="py-24 px-6 relative overflow-hidden bg-blue-50/10 dark:bg-zinc-950/10 border-y border-blue-50/40 dark:border-zinc-900/40"
    >
      {/* Background visual graphics */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-blue-500/5 dark:bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-20px' }}
          variants={FADE_IN_VARIANTS}
          className="space-y-4 text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center space-x-2 text-blue-600 dark:text-violet-400 font-mono text-sm uppercase tracking-wider">
            <ShieldCheck size={16} />
            <span>Our Guarantees</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Professional Business Websites Built For Scale
          </h2>
          <p className="text-sm md:text-base text-slate-550 dark:text-zinc-400 leading-relaxed">
            High-converting digital identities tailored to showcase your services, optimize workflows, and attract direct clients.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Mockup Switcher */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            variants={FADE_IN_VARIANTS}
            className="lg:col-span-5 space-y-6"
          >
            {/* Tabs Selector */}
            <div className="flex bg-blue-50/50 dark:bg-zinc-900/80 p-1.5 rounded-full border border-blue-100/50 dark:border-zinc-800 w-full max-w-sm mx-auto lg:mx-0">
              <button
                onClick={() => setActiveBanner('responsive')}
                className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all cursor-none ${
                  activeBanner === 'responsive'
                    ? 'bg-blue-650 dark:bg-violet-650 text-white shadow-md'
                    : 'text-slate-550 hover:text-slate-905 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                Responsive Website
              </button>
              <button
                onClick={() => setActiveBanner('corporate')}
                className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all cursor-none ${
                  activeBanner === 'corporate'
                    ? 'bg-blue-650 dark:bg-violet-650 text-white shadow-md'
                    : 'text-slate-550 hover:text-slate-905 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                Corporate System
              </button>
            </div>

            {/* Banner Preview Card */}
            <div className="relative group rounded-3xl overflow-hidden border border-blue-100 dark:border-zinc-850 shadow-xl shadow-blue-500/5 bg-white dark:bg-zinc-900/20 aspect-[4/3] flex items-center justify-center">
              {/* Image renderer */}
              <img 
                src={banners[activeBanner].path} 
                alt={banners[activeBanner].title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              />

              {/* Hover Lightbox Button overlay */}
              <div 
                onClick={() => setLightboxOpen(true)}
                className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-none"
              >
                <div className="p-3 bg-white dark:bg-zinc-950 text-slate-800 dark:text-white rounded-full shadow-lg flex items-center space-x-2 text-xs font-semibold hover:scale-105 transition-transform">
                  <Eye size={16} className="text-blue-650 dark:text-violet-400" />
                  <span>Zoom Banner Preview</span>
                </div>
              </div>

              {/* Banner Details Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/80 dark:bg-zinc-950/85 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/60 dark:border-zinc-900 flex justify-between items-center">
                <span className="text-[10px] uppercase tracking-widest font-mono text-slate-500 dark:text-zinc-400">Live Mockup</span>
                <span className="text-xs font-semibold text-blue-650 dark:text-violet-400">Built By Amos Agency</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 8 Guarantees Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20px' }}
            variants={FADE_IN_VARIANTS}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {guarantees.map((item, idx) => (
              <div 
                key={item.title}
                className="p-5 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`p-2.5 rounded-xl border border-blue-100/50 dark:border-zinc-850 w-fit ${item.color}`}>
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-zinc-100">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-550 dark:text-zinc-450 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>

      </div>

      {/* Lightbox Dialog Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm cursor-none"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-4xl bg-white dark:bg-zinc-950 border border-blue-100 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-2xl relative z-10 flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 p-2 bg-blue-50 dark:bg-zinc-900 hover:bg-blue-100 dark:hover:bg-zinc-800 rounded-full text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-white transition-colors cursor-none z-20"
              >
                <X size={18} />
              </button>

              {/* Banner Image Frame */}
              <div className="relative w-full aspect-video bg-blue-50/10 dark:bg-zinc-900/35 overflow-hidden flex items-center justify-center">
                <img 
                  src={banners[activeBanner].path} 
                  alt={banners[activeBanner].title} 
                  className="w-full h-full object-contain" 
                />
              </div>

              {/* Details text */}
              <div className="p-6 bg-blue-50/10 dark:bg-zinc-905/40 text-xs sm:text-sm border-t border-blue-100 dark:border-zinc-900">
                <span className="text-[9px] font-mono text-slate-450 dark:text-zinc-550 uppercase tracking-widest block">Agency Asset Log</span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">{banners[activeBanner].tagline}</h3>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
