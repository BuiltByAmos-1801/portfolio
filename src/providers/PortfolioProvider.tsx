'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'dark' | 'light';

interface PortfolioContextType {
  theme: Theme;
  toggleTheme: () => void;
  cursorEnabled: boolean;
  setCursorEnabled: (enabled: boolean) => void;
  chatbotOpen: boolean;
  setChatbotOpen: (open: boolean) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  // Set light (blue/white) as default theme
  const [theme, setTheme] = useState<Theme>('light');
  const [cursorEnabled, setCursorEnabled] = useState<boolean>(true);
  const [chatbotOpen, setChatbotOpen] = useState<boolean>(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);

  // Sync theme with localStorage safely
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('amos-portfolio-theme') as Theme | null;
      if (savedTheme) {
        setTheme(savedTheme);
      } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark');
      }
    } catch (e) {
      console.warn('LocalStorage reads blocked by browser security settings:', e);
    }
  }, []);

  useEffect(() => {
    const body = document.body;
    if (theme === 'dark') {
      body.classList.add('dark');
      body.style.backgroundColor = '#0f172a'; // Dark slate
    } else {
      body.classList.remove('dark');
      body.style.backgroundColor = '#f4f8ff'; // Light ice-blue
    }
    
    try {
      localStorage.setItem('amos-portfolio-theme', theme);
    } catch (e) {
      console.warn('LocalStorage writes blocked by browser security settings:', e);
    }
  }, [theme]);

  // Event listener for Ctrl+K/Cmd+K to toggle Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <PortfolioContext.Provider
      value={{
        theme,
        toggleTheme,
        cursorEnabled,
        setCursorEnabled,
        chatbotOpen,
        setChatbotOpen,
        commandPaletteOpen,
        setCommandPaletteOpen,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
