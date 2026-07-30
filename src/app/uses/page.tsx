'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Monitor, Smartphone, Keyboard, MousePointer, ShieldAlert, Cpu } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Background from '@/components/Background';
import CustomCursor from '@/components/CustomCursor';
import { WORKSPACE_SETUP, PERSONAL_INFO } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function UsesPage() {
  const categories = [
    {
      title: 'Hardware & Desk Setup',
      icon: <Monitor className="w-5 h-5 text-blue-600 dark:text-violet-400" />,
      items: [
        { name: 'MacBook Air M2 (16GB RAM)', spec: 'Primary portable machine for client meetings, design work, and Next.js full-stack development.' },
        { name: 'Windows Ryzen 7 Station', spec: 'Heavy compiling machine, Docker container host, and local testing database server.' },
        { name: 'Keychron K2 Mechanical Keyboard', spec: 'Gateron brown switches for comfortable typing flow and fast keystroke response.' },
        { name: 'Logitech MX Master 3S Mouse', spec: 'Ergonomic precision mouse. Custom gesture mappings for window spacing and terminal controls.' },
        { name: 'iPhone 15 Pro & Android Testbeds', spec: 'Used for testing responsiveness, safari compatibility, and native mobile web apps.' }
      ]
    },
    {
      title: 'Software & Development IDE',
      icon: <Cpu className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
      items: [
        { name: 'Cursor IDE / VS Code', spec: 'Primary workspace. Paired with Github Copilot and custom keybindings for maximum programming speed.' },
        { name: 'Arc Browser', spec: 'Spaces & Split-screen mode to keep documentation, local hosts, and design specs open in one viewport.' },
        { name: 'Warp Terminal', spec: 'Modern GPU-accelerated terminal. Custom command search and workflows.' },
        { name: 'Figma', spec: 'Designing wireframes, high-fidelity mockups, client branding assets, and vector assets.' },
        { name: 'Postman & Compass', spec: 'Local visual testing for REST API queries and MongoDB collections.' }
      ]
    },
    {
      title: 'Hosting & Infrastructure',
      icon: <Keyboard className="w-5 h-5 text-indigo-600 dark:text-fuchsia-405" />,
      items: [
        { name: 'Vercel Platform', spec: 'Hosting provider of choice for Next.js web applications, offering global CDN, instant deployments, and serverless edge functions.' },
        { name: 'Supabase / PostgreSQL', spec: 'Relational database choice. Perfect for high-speed API responses and row-level security permissions.' },
        { name: 'MongoDB Atlas', spec: 'Serverless document storage, perfect for ERP systems, cataloging, and quick dynamic schema updates.' },
        { name: 'n8n & Make.com', spec: 'Visual automation servers, running cron triggers, automated webhook ingestion, and lead scraping pipelines.' }
      ]
    }
  ];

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
            My Workspace & Tool Stack
          </h1>
          <p className="text-slate-600 dark:text-zinc-400 text-base max-w-2xl leading-relaxed">
            A comprehensive catalog of the physical hardware, IDE extensions, applications, and cloud services I use on a daily basis to design, program, and scale products as the Founder of <span className="text-blue-600 dark:text-violet-400 font-medium">Built By Amos</span>.
          </p>
        </motion.div>

        {/* Uses List */}
        <div className="space-y-12">
          {categories.map((cat, catIdx) => (
            <motion.section
              key={catIdx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3 border-b border-blue-100 dark:border-zinc-800 pb-3">
                {cat.icon}
                <h2 className="text-xl font-bold text-slate-900 dark:text-white font-mono">
                  {cat.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {cat.items.map((item, itemIdx) => (
                  <div 
                    key={itemIdx}
                    className="p-5 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <h3 className="font-bold text-base text-slate-800 dark:text-zinc-100">
                        {item.name}
                      </h3>
                      <p className="text-sm text-slate-650 dark:text-zinc-400 leading-relaxed">
                        {item.spec}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
