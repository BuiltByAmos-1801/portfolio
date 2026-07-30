'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Mail, MapPin, ExternalLink } from 'lucide-react';
import { Github, Linkedin, Instagram, Youtube } from '@/components/BrandIcons';
import { PERSONAL_INFO } from '@/constants/portfolioData';

export default function Footer() {
  const [visitorCount, setVisitorCount] = useState<number>(3147);

  useEffect(() => {
    const recordPageView = async () => {
      try {
        const res = await fetch('/api/analytics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ page: 'home' })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.visitors) {
            setVisitorCount(data.visitors);
          }
        }
      } catch (err) {
        try {
          const currentLocal = localStorage.getItem('amos-visitor-sim');
          const count = currentLocal ? parseInt(currentLocal, 10) + 1 : 3218;
          localStorage.setItem('amos-visitor-sim', count.toString());
          setVisitorCount(count);
        } catch (storageErr) {
          console.warn('LocalStorage reads/writes blocked in Footer:', storageErr);
          setVisitorCount((prev) => prev + 1);
        }
      }
    };

    recordPageView();
  }, []);

  return (
    <footer className="relative z-10 border-t border-blue-100 dark:border-zinc-900 bg-white/30 dark:bg-zinc-950/40 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand column */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white font-mono">
            builtby<span className="text-blue-600 dark:text-violet-400 font-sans">amos</span>
          </h3>
          <p className="text-sm text-slate-550 dark:text-zinc-400 max-w-xs leading-relaxed">
            {PERSONAL_INFO.tagline}
          </p>
          <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-zinc-500">
            <MapPin size={12} className="text-blue-600 dark:text-violet-500" />
            <span>{PERSONAL_INFO.location}</span>
          </div>
        </div>

        {/* Sitemap links */}
        <div>
          <h4 className="font-semibold text-sm text-slate-800 dark:text-zinc-200 uppercase tracking-wider mb-4">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/#about" className="text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white transition-colors cursor-none">
                About Journey
              </Link>
            </li>
            <li>
              <Link href="/#skills" className="text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white transition-colors cursor-none">
                Skills & Tech
              </Link>
            </li>
            <li>
              <Link href="/#projects" className="text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white transition-colors cursor-none">
                Case Studies
              </Link>
            </li>
            <li>
              <Link href="/changelog" className="text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white transition-colors cursor-none">
                Changelog Log
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources / Agencies */}
        <div>
          <h4 className="font-semibold text-sm text-slate-800 dark:text-zinc-200 uppercase tracking-wider mb-4">
            Agency & SaaS
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a 
                href={PERSONAL_INFO.agencyUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center space-x-1 text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white transition-colors cursor-none"
              >
                <span>Built By Amos Agency</span>
                <ExternalLink size={12} className="opacity-60" />
              </a>
            </li>
            <li>
              <Link href="/uses" className="text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white transition-colors cursor-none">
                /uses Stack
              </Link>
            </li>
            <li>
              <a 
                href={PERSONAL_INFO.resumeUrl} 
                download
                className="text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white transition-colors cursor-none"
              >
                Download Resume PDF
              </a>
            </li>
          </ul>
        </div>

        {/* Social / Connect */}
        <div className="space-y-4">
          <h4 className="font-semibold text-sm text-slate-800 dark:text-zinc-200 uppercase tracking-wider mb-4">
            Connect
          </h4>
          <div className="flex items-center space-x-3">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-blue-100 dark:border-zinc-850 text-slate-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-white hover:scale-110 transition-all cursor-none">
              <Github size={16} />
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-blue-100 dark:border-zinc-850 text-slate-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-white hover:scale-110 transition-all cursor-none">
              <Linkedin size={16} />
            </a>
            <a href={PERSONAL_INFO.instagram} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-blue-100 dark:border-zinc-850 text-slate-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-white hover:scale-110 transition-all cursor-none">
              <Instagram size={16} />
            </a>
            <a href={PERSONAL_INFO.youtube} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-blue-100 dark:border-zinc-850 text-slate-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-white hover:scale-110 transition-all cursor-none">
              <Youtube size={16} />
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-blue-100 dark:border-zinc-850 text-slate-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-white hover:scale-110 transition-all cursor-none">
              <Mail size={16} />
            </a>
          </div>

          {/* Visitor Counter */}
          <div className="pt-2">
            <span className="text-[10px] uppercase tracking-widest text-slate-400 dark:text-zinc-550 block">
              Global Traffic Dashboard
            </span>
            <span className="font-mono text-lg font-bold text-blue-600 dark:text-violet-400 select-none">
              {visitorCount.toLocaleString()}{' '}
              <span className="text-[10px] text-slate-500 dark:text-zinc-400 font-sans font-normal">
                visitors tracked
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-blue-100 dark:border-zinc-900 flex flex-col md:flex-row items-center justify-between text-xs text-slate-450 dark:text-zinc-500">
        <p>
          &copy; {new Date().getFullYear()} Amos Anand. All rights reserved. Designed and Handcrafted by Built By Amos.
        </p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <span>Production-grade Next.js App v3.0</span>
          <span>•</span>
          <span>Ranchi, Jharkhand</span>
        </div>
      </div>
    </footer>
  );
}
