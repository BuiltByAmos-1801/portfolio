'use client';

import React from 'react';

export default function Background() {
  return (
    <div className="fixed inset-0 w-full h-full -z-50 overflow-hidden pointer-events-none select-none">
      {/* Hardware-accelerated Aurora glows */}
      <div className="aurora-bg">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
        <div className="aurora-blob aurora-blob-3" />
      </div>

      {/* Grid line overlay: using a soft blue tint for light mode, deep gray for dark mode */}
      <div className="absolute inset-0 w-full h-full opacity-[0.25] dark:opacity-[0.08] bg-grid-mask">
        <div 
          className="w-full h-full bg-[linear-gradient(to_right,rgba(37,99,235,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.06)_1px,transparent_1px)] bg-[size:32px_32px]" 
        />
      </div>

      {/* Subtle radial center light - fades to solid background on edges */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,#f4f8ff_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_45%,#0f172a_100%)] pointer-events-none" />
    </div>
  );
}
