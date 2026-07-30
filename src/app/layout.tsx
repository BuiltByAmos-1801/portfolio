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
    default: 'Amos Anand | Software Engineer, AI Developer & Founder',
    template: '%s | Amos Anand'
  },
  description: 'Personal portfolio of Amos Anand, Founder of Built By Amos. Developing premium SaaS, client dashboard ERPs, and automated generative AI agent pipelines.',
  keywords: ['Amos Anand', 'Built By Amos', 'Software Engineer Ranchi', 'Full Stack Developer', 'AI Developer India', 'Next.js developer', 'Framer Motion portfolio'],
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
    title: 'Amos Anand | Software Engineer, AI Developer & Founder',
    description: 'Developing premium SaaS dashboard ERPs, and automated generative AI agent workflows.',
    siteName: 'Amos Anand Portfolio',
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
    title: 'Amos Anand | Software Engineer, AI Developer & Founder',
    description: 'Developing premium SaaS dashboard ERPs, and automated generative AI agent workflows.',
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
  // Structured schema for search engines (JSON-LD)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    'name': PERSONAL_INFO.name,
    'jobTitle': 'Software Engineer & Entrepreneur',
    'worksFor': {
      '@type': 'Organization',
      'name': PERSONAL_INFO.agency,
      'url': PERSONAL_INFO.agencyUrl
    },
    'url': 'https://builtbyamos.in',
    'email': PERSONAL_INFO.email,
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
      PERSONAL_INFO.youtube
    ]
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
