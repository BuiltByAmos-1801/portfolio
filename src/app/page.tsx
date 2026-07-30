import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Background from '@/components/Background';
import CustomCursor from '@/components/CustomCursor';
import { FAQS, PROJECTS, SERVICES } from '@/constants/portfolioData';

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
  // WebPage Schema
  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://builtbyamos.in/#webpage',
    'url': 'https://builtbyamos.in',
    'name': 'Built By Amos | Amos Anand - Software Engineer & Full Stack Developer',
    'description': "Hi, I'm Amos Anand, founder of Built By Amos. Software Engineer, Full Stack Developer, Android Developer, AI Developer and Freelancer. Explore my portfolio, projects, experience, skills and digital solutions.",
    'isPartOf': {
      '@type': 'WebSite',
      '@id': 'https://builtbyamos.in/#website'
    },
    'about': {
      '@type': 'Person',
      '@id': 'https://builtbyamos.in/#person'
    }
  };

  // Breadcrumb Schema
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://builtbyamos.in'
      }
    ]
  };

  // FAQ Schema
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': FAQS.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };

  // Projects Schema (CreativeWorks)
  const projectsJsonLd = PROJECTS.map((proj) => ({
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    'name': proj.title,
    'description': proj.description,
    'genre': proj.category,
    'creator': {
      '@type': 'Person',
      '@id': 'https://builtbyamos.in/#person'
    },
    'url': proj.demoUrl || proj.githubUrl || 'https://builtbyamos.in',
    'keywords': proj.technologies.join(', ')
  }));

  // Services Schema (Services)
  const servicesJsonLd = SERVICES.map((serv) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': serv.title,
    'description': serv.description,
    'provider': {
      '@type': 'Organization',
      '@id': 'https://builtbyamos.in/#organization'
    },
    'areaServed': 'Worldwide'
  }));

  return (
    <div className="relative min-h-screen text-slate-800 dark:text-zinc-100 flex flex-col justify-between overflow-x-hidden">
      {/* JSON-LD Rich Snippet Scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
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
