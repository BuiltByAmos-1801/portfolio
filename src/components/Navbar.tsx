'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Search, MessageSquare, Terminal } from 'lucide-react';
import { usePortfolio } from '@/providers/PortfolioProvider';
import { PERSONAL_INFO } from '@/constants/portfolioData';

const NAV_ITEMS = [
  { name: 'About', href: '/#about' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Services', href: '/#services' },
  { name: 'Changelog', href: '/changelog' },
  { name: 'Uses', href: '/uses' },
];

export default function Navbar() {
  const { theme, toggleTheme, setChatbotOpen, setCommandPaletteOpen } = usePortfolio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pathname = usePathname();

  // Track scroll position for navbar background and progress bar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'glass-navbar py-3 shadow-lg' 
          : 'bg-transparent py-5'
      }`}
    >
      {/* Scroll Progress Bar */}
      <div 
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 transition-all duration-75"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center shadow-md shadow-blue-500/5 group-hover:scale-105 transition-transform duration-200 bg-white dark:bg-zinc-950 p-0.5">
            <img 
              src="/assets/logo.png" 
              alt="Built By Amos Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-bold text-lg text-slate-900 dark:text-white font-mono tracking-tight">
            builtby<span className="text-blue-600 dark:text-violet-400 font-sans">amos</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 relative group cursor-none outline-none ${
                  isActive
                    ? 'bg-blue-600/10 dark:bg-violet-500/15 border border-blue-500/20 dark:border-violet-500/30 text-blue-600 dark:text-violet-400 font-bold'
                    : 'text-slate-650 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white border border-transparent'
                }`}
              >
                {item.name}
                {!isActive && (
                  <span className="absolute bottom-1 left-4 right-4 h-[1px] bg-blue-600 dark:bg-violet-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-250" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Navigation Action Controls */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Command Palette Trigger */}
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="p-2 rounded-lg border border-blue-100 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 hover:bg-blue-50 dark:hover:bg-zinc-800/50 text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white transition-all cursor-none"
            title="Search palette (Ctrl+K)"
          >
            <Search size={18} />
          </button>

          {/* Chatbot Trigger */}
          <button
            onClick={() => setChatbotOpen(true)}
            className="p-2 rounded-lg border border-blue-100 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 hover:bg-blue-50 dark:hover:bg-zinc-800/50 text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white transition-all cursor-none"
            title="Chat with Amos AI"
          >
            <MessageSquare size={18} />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-blue-100 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 hover:bg-blue-50 dark:hover:bg-zinc-800/50 text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white transition-all cursor-none"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Hire Me CTA */}
          <Link
            href="/#contact"
            className="px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 dark:from-violet-600 dark:to-cyan-500 dark:hover:from-violet-500 dark:hover:to-cyan-400 text-white shadow shadow-blue-500/10 hover:scale-105 transition-all duration-200 cursor-none"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center space-x-2">
          {/* Theme Toggle Mobile */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Command Palette Trigger Mobile */}
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="p-2 rounded-lg text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white"
          >
            <Search size={18} />
          </button>

          {/* Hamburger Menu */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-500 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-navbar border-t border-blue-100 dark:border-zinc-900 mt-2 px-6 py-4 overflow-hidden"
          >
            <div className="flex flex-col space-y-3">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-2 text-sm font-semibold transition-colors outline-none ${
                      isActive 
                        ? 'text-blue-600 dark:text-violet-400 font-bold' 
                        : 'text-slate-650 hover:text-blue-600 dark:text-zinc-450 dark:hover:text-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <hr className="border-blue-100/50 dark:border-zinc-800" />
              <div className="flex space-x-3 py-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setChatbotOpen(true);
                  }}
                  className="flex items-center space-x-2 text-sm font-semibold text-slate-650 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-white"
                >
                  <MessageSquare size={16} />
                  <span>Amos AI Chat</span>
                </button>
              </div>
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-sm shadow"
              >
                Hire Me
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
