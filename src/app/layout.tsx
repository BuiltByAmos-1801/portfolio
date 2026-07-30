import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { PortfolioProvider } from '@/providers/PortfolioProvider';
import CommandPalette from '@/components/CommandPalette';
import AIChatbot from '@/components/AIChatbot';
import { PERSONAL_INFO } from '@/constants/portfolioData';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  icons: {
    icon: '/favicon.ico',
  },
  title: {
    default: 'Built By Amos | Amos Anand - Software Engineer & Full Stack Developer',
    template: '%s | Amos Anand'
  },
  description: "Hi, I'm Amos Anand, founder of Built By Amos. Software Engineer, Full Stack Developer, Android Developer, AI Developer and Freelancer. Explore my portfolio, projects, experience, skills and digital solutions.",
  keywords: [
    'Amos Anand',
    'Built By Amos',
    'Software Engineer',
    'Full Stack Developer',
    'Web Developer',
    'Frontend Developer',
    'Backend Developer',
    'Android App Developer',
    'AI Developer',
    'Python Developer',
    'React Developer',
    'Next.js Developer',
    'UI UX Designer',
    'Freelancer',
    'Portfolio',
    'Business Website Developer',
    'Custom Software Developer',
    'SEO Expert',
    'Google Business Profile Expert'
  ],
  authors: [{ name: 'Amos Anand', url: 'https://builtbyamos.in' }],
  creator: 'Amos Anand',
  metadataBase: new URL('https://builtbyamos.in'),
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://builtbyamos.in',
    title: 'Built By Amos | Amos Anand - Software Engineer & Full Stack Developer',
    description: "Hi, I'm Amos Anand, founder of Built By Amos. Software Engineer, Full Stack Developer, Android Developer, AI Developer and Freelancer.",
    siteName: 'Built By Amos',
    images: [
      {
        url: '/assets/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Amos Anand Personal Portfolio'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Built By Amos | Amos Anand - Software Engineer & Full Stack Developer',
    description: "Hi, I'm Amos Anand, founder of Built By Amos. Software Engineer, Full Stack Developer, Android Developer, AI Developer and Freelancer.",
    creator: '@builtbyamos',
    images: ['/assets/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Person schema for search engines (JSON-LD)
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://builtbyamos.in/#person',
    'name': PERSONAL_INFO.name,
    'alternateName': 'Built By Amos',
    'jobTitle': 'Software Engineer',
    'description': "Hi, I'm Amos Anand, founder of Built By Amos. Software Engineer, Full Stack Developer, Android Developer, AI Developer and Freelancer.",
    'url': 'https://builtbyamos.in',
    'email': PERSONAL_INFO.email,
    'telephone': PERSONAL_INFO.phone,
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': 'Ranchi',
      'addressRegion': 'Jharkhand',
      'addressCountry': 'India'
    },
    'sameAs': [
      PERSONAL_INFO.github,
      PERSONAL_INFO.linkedin,
      PERSONAL_INFO.instagram,
      PERSONAL_INFO.youtube,
      'https://x.com/builtbyamos',
      'https://builtbyamos.in'
    ],
    'worksFor': {
      '@type': 'Organization',
      '@id': 'https://builtbyamos.in/#organization'
    },
    'knowsAbout': [
      'Software Engineering',
      'Full Stack Development',
      'Web Development',
      'Android App Development',
      'AI Developer',
      'Python Developer',
      'React Developer',
      'Next.js Developer',
      'UI UX Designing',
      'Search Engine Optimization (SEO)',
      'Google Business Profile optimization',
      'Business Automation'
    ]
  };

  // Structured Organization schema
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://builtbyamos.in/#organization',
    'name': 'Built By Amos',
    'alternateName': 'Amos Anand Software & Digital Solutions',
    'url': 'https://builtbyamos.in',
    'logo': 'https://builtbyamos.in/assets/built-by-amos-logo.webp',
    'founder': {
      '@type': 'Person',
      '@id': 'https://builtbyamos.in/#person'
    },
    'description': 'Built By Amos is a premium software engineering and development agency founded by Amos Anand. Specializing in Next.js web application development, custom ERP software, Android app development, SEO optimization, and AI automation.',
    'contactPoint': {
      '@type': 'ContactPoint',
      'email': PERSONAL_INFO.email,
      'telephone': PERSONAL_INFO.phone,
      'contactType': 'sales & support'
    },
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': 'Ranchi',
      'addressRegion': 'Jharkhand',
      'addressCountry': 'India'
    }
  };

  // Structured Website schema
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://builtbyamos.in/#website',
    'url': 'https://builtbyamos.in',
    'name': 'Built By Amos | Amos Anand',
    'publisher': {
      '@type': 'Organization',
      '@id': 'https://builtbyamos.in/#organization'
    }
  };

  // Structured ProfessionalService schema
  const professionalServiceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://builtbyamos.in/#service',
    'name': 'Built By Amos',
    'image': 'https://builtbyamos.in/assets/built-by-amos-logo.webp',
    'url': 'https://builtbyamos.in',
    'telephone': PERSONAL_INFO.phone,
    'priceRange': '$$',
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': 'Ranchi',
      'addressRegion': 'Jharkhand',
      'addressCountry': 'India'
    },
    'founder': {
      '@type': 'Person',
      '@id': 'https://builtbyamos.in/#person'
    },
    'areaServed': 'Worldwide',
    'description': 'Premium software development agency providing design-first full stack web apps, custom SaaS dashboards, Android app engineering, SEO services, and AI automation solutions.'
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <PortfolioProvider>
          {children}
          <CommandPalette />
          <AIChatbot />
        </PortfolioProvider>
      </body>
    </html>
  );
}
