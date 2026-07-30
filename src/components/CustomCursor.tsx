'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePortfolio } from '@/providers/PortfolioProvider';

export default function CustomCursor() {
  const { cursorEnabled } = usePortfolio();
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Motion values for coordinates
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Springs for smooth trailing effect (larger circle)
  const springConfig = { damping: 30, stiffness: 250, mass: 0.5 };
  const trailX = useSpring(cursorX, springConfig);
  const trailY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (!cursorEnabled) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorEnabled, cursorX, cursorY, visible]);

  useEffect(() => {
    if (!cursorEnabled) return;

    // Detect hovers on links, buttons, inputs, textareas, and elements with 'data-cursor-hover'
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[data-cursor-hover]');

      if (isInteractive) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver);
    return () => window.removeEventListener('mouseover', handleMouseOver);
  }, [cursorEnabled]);

  // Disable on mobile/touch screens
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  useEffect(() => {
    setIsTouchDevice(
      'ontouchstart' in window || navigator.maxTouchPoints > 0
    );
  }, []);

  // Manage custom-cursor-active class to hide default cursor dynamically
  useEffect(() => {
    const body = document.body;
    const shouldHide = cursorEnabled && !isTouchDevice && visible;
    if (shouldHide) {
      body.classList.add('custom-cursor-active');
    } else {
      body.classList.remove('custom-cursor-active');
    }
    return () => {
      body.classList.remove('custom-cursor-active');
    };
  }, [cursorEnabled, isTouchDevice, visible]);

  if (!cursorEnabled || isTouchDevice || !visible) return null;

  return (
    <>
      {/* Small Core Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-violet-500 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />

      {/* Trailing Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-violet-400/40 pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 bg-violet-500/5 mix-blend-difference"
        style={{
          x: trailX,
          y: trailY,
        }}
        animate={{
          scale: hovered ? 1.8 : 1,
          borderColor: hovered ? 'rgba(6, 182, 212, 0.8)' : 'rgba(139, 92, 246, 0.4)',
          backgroundColor: hovered ? 'rgba(6, 182, 212, 0.1)' : 'rgba(139, 92, 246, 0.05)',
        }}
        transition={{ type: 'tween', duration: 0.15 }}
      />
    </>
  );
}
