'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Calendar, Clock, X, ArrowRight, Sparkles } from 'lucide-react';
import { BLOG_POSTS } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
}

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section 
      id="blog" 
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
            <BookOpen size={16} />
            <span>Developer Journal</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Latest Articles & Blogs
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {BLOG_POSTS.map((post, idx) => (
            <motion.div
              key={post.slug}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-violet-500/20 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-4">
                {/* Meta details */}
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-zinc-950/60 border border-blue-100/50 dark:border-zinc-900 text-blue-600 dark:text-zinc-400 font-bold uppercase">
                    {post.category}
                  </span>
                  <span className="flex items-center">
                    <Clock size={10} className="mr-1" />
                    {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-violet-400 transition-colors leading-snug">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              {/* Action trigger */}
              <div className="pt-4 border-t border-blue-50 dark:border-zinc-850 flex justify-between items-center text-xs">
                <span className="text-slate-400 dark:text-zinc-500 font-mono">{post.date}</span>
                <button
                  onClick={() => setSelectedPost(post)}
                  className="text-blue-600 dark:text-violet-400 font-semibold hover:underline flex items-center cursor-none"
                >
                  Read Excerpt
                  <ArrowRight size={12} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Blog reading lightbox modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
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
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 p-2 bg-blue-50 dark:bg-zinc-900 hover:bg-blue-100 dark:hover:bg-zinc-800 rounded-full text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-white transition-colors cursor-none z-20"
              >
                <X size={18} />
              </button>

              {/* Modal header */}
              <div className="p-6 border-b border-blue-100/60 dark:border-zinc-900 bg-blue-50/20 dark:bg-zinc-900/40">
                <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-zinc-500 font-mono mb-2">
                  <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-violet-950 text-blue-700 dark:text-violet-300 font-bold uppercase border border-blue-200/50 dark:border-violet-900/40">
                    {selectedPost.category}
                  </span>
                  <span className="flex items-center">
                    <Calendar size={12} className="mr-1" />
                    {selectedPost.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center">
                    <Clock size={12} className="mr-1" />
                    {selectedPost.readTime}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {selectedPost.title}
                </h3>
              </div>

              {/* Article content details */}
              <div className="p-6 space-y-4 overflow-y-auto max-h-[300px]">
                <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed font-semibold">
                  {selectedPost.excerpt}
                </p>
                <p className="text-xs text-slate-600 dark:text-zinc-450 leading-relaxed">
                  In this detailed journal entry, Amos Anand covers standard implementations of modern developer workflows, API integrations, and product validation checks. Read the full post on our Medium/LinkedIn pages or align with Amos at amosanand12@gmail.com for custom SaaS code consultancy.
                </p>
              </div>

              {/* Footer */}
              <div className="p-4 bg-blue-50/20 dark:bg-zinc-900/40 border-t border-blue-100/60 dark:border-zinc-900 flex justify-between items-center text-xs">
                <span className="text-[10px] text-slate-500 dark:text-zinc-500 font-mono uppercase">Amos Anand Journal</span>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-4 py-2 bg-blue-600 dark:bg-zinc-900 hover:bg-blue-500 dark:hover:bg-zinc-850 text-white font-semibold rounded-xl cursor-none"
                >
                  Close article
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
