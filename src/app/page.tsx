import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Background from '@/components/Background';
import CustomCursor from '@/components/CustomCursor';

// Modular Sections imports
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Dashboard from '@/sections/Dashboard';
import Skills from '@/sections/Skills';
import Projects from '@/sections/Projects';
import Services from '@/sections/Services';
import AgencyPromise from '@/sections/AgencyPromise';
import Experience from '@/sections/Experience';
import Journey from '@/sections/Journey';
import Education from '@/sections/Education';
import Achievements from '@/sections/Achievements';
import LifeOS from '@/sections/LifeOS';
import Workspace from '@/sections/Workspace';
import Lifestyle from '@/sections/Lifestyle';
import Goals from '@/sections/Goals';
import Blog from '@/sections/Blog';
import Gallery from '@/sections/Gallery';
import Testimonials from '@/sections/Testimonials';
import FAQ from '@/sections/FAQ';
import Contact from '@/sections/Contact';

export default function Home() {
  return (
    <div className="relative min-h-screen text-slate-800 dark:text-zinc-100 flex flex-col justify-between overflow-x-hidden">
      {/* Immersive background grid & glow blobs */}
      <Background />

      {/* Sleek animated cursor trail */}
      <CustomCursor />

      {/* Floating glass header */}
      <Navbar />

      {/* Core sections stream */}
      <main className="flex-1 w-full relative z-10">
        <Hero />
        <About />
        <Dashboard />
        <Skills />
        <Projects />
        <Services />
        <AgencyPromise />
        <Experience />
        <Journey />
        <Education />
        <Achievements />
        <LifeOS />
        <Workspace />
        <Lifestyle />
        <Goals />
        <Blog />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      {/* Corporate footer details */}
      <Footer />
    </div>
  );
}
