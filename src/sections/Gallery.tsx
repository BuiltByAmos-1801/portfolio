'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, Camera, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState<GalleryItem | null>(null);

  return (
    <section 
      id="gallery" 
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
            <Camera size={16} />
            <span>Visual Log</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Workspace & Travels
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Gallery Masonry/Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item: GalleryItem, idx: number) => (
            <motion.div
              key={item.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedImg(item)}
              className="rounded-2xl overflow-hidden glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-violet-500/20 transition-all flex flex-col cursor-none"
            >
              {/* Graphic Frame Mock */}
              <div className="relative w-full aspect-video bg-blue-50 dark:bg-zinc-950/60 overflow-hidden flex flex-col justify-center items-center">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>

              {/* Caption Text Details */}
              <div className="p-4 flex items-center justify-between text-xs border-t border-blue-50 dark:border-zinc-850 bg-blue-50/20 dark:bg-zinc-900/40">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mt-0.5">
                    {item.category}
                  </span>
                </div>
                <span className="text-blue-600 dark:text-violet-400 font-bold hover:underline">
                  View
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Credential Modal */}
      <AnimatePresence>
        {selectedImg && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImg(null)}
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
                onClick={() => setSelectedImg(null)}
                className="absolute top-4 right-4 p-2 bg-blue-50 dark:bg-zinc-900 hover:bg-blue-100 dark:hover:bg-zinc-800 rounded-full text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-white transition-colors cursor-none z-20"
              >
                <X size={18} />
              </button>

              {/* Graphic Mock details */}
              <div className="relative w-full aspect-video bg-blue-50/30 dark:bg-zinc-900 overflow-hidden flex items-center justify-center border-b border-blue-100 dark:border-zinc-900">
                <img 
                  src={selectedImg.image} 
                  alt={selectedImg.title} 
                  className="w-full h-full object-contain" 
                />
              </div>

              {/* Details text */}
              <div className="p-6 space-y-2 bg-blue-50/10 dark:bg-zinc-905/40 text-xs sm:text-sm">
                <span className="text-[9px] font-mono text-slate-450 dark:text-zinc-550 uppercase tracking-widest block">{selectedImg.category} Log</span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{selectedImg.title}</h3>
                <p className="text-slate-600 dark:text-zinc-405 leading-relaxed">
                  Visual snapshot from Amos's local operations in Ranchi, showcasing workspace organization and team alignments.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
