'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Layout, Briefcase, FileText, Sun, Moon, ArrowRight, X, Laptop } from 'lucide-react';
import { usePortfolio } from '@/providers/PortfolioProvider';
import { PROJECTS, PERSONAL_INFO } from '@/constants/portfolioData';

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  action: () => void;
  category: 'Pages & Navigation' | 'Quick Actions' | 'Featured Projects';
}

export default function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen, theme, toggleTheme, setChatbotOpen } = usePortfolio();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Reset indices and focus on open
  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [commandPaletteOpen]);

  // Define commands list
  const commands: CommandItem[] = [
    // Navigation
    {
      id: 'nav-home',
      title: 'Go to Home / Hero',
      subtitle: 'Jump back to the main greeting',
      icon: <Layout className="w-4 h-4" />,
      action: () => { router.push('/#hero'); setCommandPaletteOpen(false); },
      category: 'Pages & Navigation'
    },
    {
      id: 'nav-about',
      title: 'About Amos Anand',
      subtitle: 'Mission, values, and vision story',
      icon: <FileText className="w-4 h-4" />,
      action: () => { router.push('/#about'); setCommandPaletteOpen(false); },
      category: 'Pages & Navigation'
    },
    {
      id: 'nav-skills',
      title: 'Skills & Tech Stack',
      subtitle: 'Core frontend, backend, and AI capabilities',
      icon: <Laptop className="w-4 h-4" />,
      action: () => { router.push('/#skills'); setCommandPaletteOpen(false); },
      category: 'Pages & Navigation'
    },
    {
      id: 'nav-experience',
      title: 'Professional Experience',
      subtitle: 'Employment history timeline',
      icon: <Briefcase className="w-4 h-4" />,
      action: () => { router.push('/#experience'); setCommandPaletteOpen(false); },
      category: 'Pages & Navigation'
    },
    {
      id: 'nav-uses',
      title: 'Uses Page (/uses)',
      subtitle: 'Desk workspace setup specs',
      icon: <Laptop className="w-4 h-4" />,
      action: () => { router.push('/uses'); setCommandPaletteOpen(false); },
      category: 'Pages & Navigation'
    },
    {
      id: 'nav-changelog',
      title: 'Changelog Page (/changelog)',
      subtitle: 'Milestone historical record',
      icon: <FileText className="w-4 h-4" />,
      action: () => { router.push('/changelog'); setCommandPaletteOpen(false); },
      category: 'Pages & Navigation'
    },

    // Quick Actions
    {
      id: 'act-theme',
      title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      subtitle: 'Toggle global color palette',
      icon: theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
      action: () => { toggleTheme(); setCommandPaletteOpen(false); },
      category: 'Quick Actions'
    },
    {
      id: 'act-chatbot',
      title: 'Launch Amos AI Chat',
      subtitle: 'Open the floating assistant drawer',
      icon: <FileText className="w-4 h-4" />,
      action: () => { setChatbotOpen(true); setCommandPaletteOpen(false); },
      category: 'Quick Actions'
    },
    {
      id: 'act-resume',
      title: 'Download Resume PDF',
      subtitle: 'Retrieve career documentation file',
      icon: <FileText className="w-4 h-4" />,
      action: () => {
        const link = document.createElement('a');
        link.href = PERSONAL_INFO.resumeUrl;
        link.download = 'Amos_Anand_Resume.pdf';
        link.click();
        setCommandPaletteOpen(false);
      },
      category: 'Quick Actions'
    },

    // Featured Projects
    ...PROJECTS.slice(0, 3).map((proj) => ({
      id: `proj-${proj.id}`,
      title: proj.title,
      subtitle: `Case Study: ${proj.tagline}`,
      icon: <Briefcase className="w-4 h-4" />,
      action: () => {
        router.push('/#projects');
        setCommandPaletteOpen(false);
      },
      category: 'Featured Projects' as const
    }))
  ];

  // Filter commands by search term
  const filteredCommands = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.subtitle.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!commandPaletteOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen, selectedIndex, filteredCommands, setCommandPaletteOpen]);

  // Adjust scroll of items dynamically if selected gets out of viewport
  useEffect(() => {
    if (listRef.current) {
      const selectedElement = listRef.current.children[selectedIndex] as HTMLElement;
      if (selectedElement) {
        selectedElement.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <div className="fixed inset-0 w-full h-full z-[100] flex items-start justify-center pt-24 px-4">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCommandPaletteOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
          />

          {/* Palette Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="w-full max-w-2xl bg-white/95 dark:bg-zinc-900/95 border border-blue-100 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-10 pointer-events-auto flex flex-col max-h-[480px]"
          >
            {/* Search Input Box */}
            <div className="flex items-center px-4 border-b border-blue-50 dark:border-zinc-850">
              <Search className="text-slate-450 dark:text-zinc-550 w-5 h-5 mr-3 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search commands, pages, projects..."
                className="w-full py-4 bg-transparent outline-none border-none text-slate-800 dark:text-zinc-150 placeholder-slate-450 dark:placeholder-zinc-500 text-sm cursor-none"
              />
              <button
                onClick={() => setCommandPaletteOpen(false)}
                className="p-1 text-slate-450 hover:text-slate-800 dark:text-zinc-500 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800/50 cursor-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Commands List */}
            <div 
              ref={listRef}
              className="overflow-y-auto flex-1 p-2 space-y-1"
            >
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, idx) => {
                  const isSelected = idx === selectedIndex;
                  const showHeader = idx === 0 || filteredCommands[idx - 1].category !== cmd.category;

                  return (
                    <React.Fragment key={cmd.id}>
                      {showHeader && (
                        <div className="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-450 dark:text-zinc-550">
                          {cmd.category}
                        </div>
                      )}
                      <button
                        onClick={cmd.action}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all cursor-none ${
                          isSelected
                            ? 'bg-blue-650 text-white dark:bg-violet-600 shadow-lg shadow-blue-500/10'
                            : 'hover:bg-blue-50/50 dark:hover:bg-zinc-800/40 text-slate-700 dark:text-zinc-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-blue-500 dark:bg-violet-500 text-white' : 'bg-blue-50 dark:bg-zinc-800 text-blue-600 dark:text-zinc-400'}`}>
                            {cmd.icon}
                          </div>
                          <div>
                            <div className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-slate-800 dark:text-zinc-200'}`}>
                              {cmd.title}
                            </div>
                            <div className={`text-xs ${isSelected ? 'text-blue-100 dark:text-violet-200' : 'text-slate-500 dark:text-zinc-500'}`}>
                              {cmd.subtitle}
                            </div>
                          </div>
                        </div>
                        {isSelected && (
                          <span className="text-[10px] font-mono px-2 py-0.5 bg-blue-550 dark:bg-violet-500 rounded text-white">
                            Enter
                          </span>
                        )}
                      </button>
                    </React.Fragment>
                  );
                })
              ) : (
                <div className="py-12 text-center text-sm text-slate-450 dark:text-zinc-500">
                  No matching commands found. Try searching for "switch", "uses", or "resume".
                </div>
              )}
            </div>

            {/* Footer Legend */}
            <div className="px-4 py-2 bg-blue-50/30 dark:bg-zinc-950/40 border-t border-blue-50 dark:border-zinc-850 flex items-center justify-between text-[10px] text-slate-450 dark:text-zinc-500">
              <div className="flex space-x-3">
                <span><kbd className="font-mono bg-blue-50 dark:bg-zinc-800 px-1 py-0.5 rounded text-[9px] border border-blue-100 dark:border-zinc-700">↑↓</kbd> Navigate</span>
                <span><kbd className="font-mono bg-blue-50 dark:bg-zinc-800 px-1 py-0.5 rounded text-[9px] border border-blue-100 dark:border-zinc-700">Enter</kbd> Select</span>
                <span><kbd className="font-mono bg-blue-50 dark:bg-zinc-800 px-1 py-0.5 rounded text-[9px] border border-blue-100 dark:border-zinc-700">Esc</kbd> Close</span>
              </div>
              <div>
                <span>Press <kbd className="font-mono bg-blue-50 dark:bg-zinc-800 px-1 py-0.5 rounded text-[9px] border border-blue-100 dark:border-zinc-700">Ctrl+K</kbd> anytime</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
