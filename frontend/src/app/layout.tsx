import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/config/site';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const SITE_URL = siteConfig.url;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: 'AssignmentBros — Expert Assignment Help & Academic Writing Services',
    template: '%s | AssignmentBros',
  },

  description:
    'Get expert assignment help worldwide. Professional essay writing, coding projects, dissertations, research papers & thesis assistance. Plagiarism-free, on-time delivery. Trusted by students in Australia, Nepal, UK & US.',

  keywords: [
    'assignment help',
    'essay writing service',
    'academic writing',
    'coding projects',
    'dissertation help',
    'research paper writing',
    'thesis assistance',
    'homework help',
    'assignment writing service',
    'college assignment help',
    'university assignment help',
    'online assignment help',
    'programming assignment help',
    'coursework help',
    'assignment help Australia',
    'assignment help Nepal',
    'assignment help UK',
    'assignment help USA',
    'plagiarism free assignments',
    'final year project help',
    'AssignmentBros',
  ],

  authors: [{ name: 'AssignmentBros', url: SITE_URL }],
  creator: 'AssignmentBros',
  publisher: 'AssignmentBros',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'AssignmentBros',
    title: 'AssignmentBros — Expert Assignment Help & Academic Writing Services',
    description:
      'Professional essay writing, coding projects, dissertations & assignment help. Plagiarism-free, on-time delivery. Trusted by students worldwide.',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'AssignmentBros — Stop stressing over your assignments',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'AssignmentBros — Expert Assignment Help & Academic Writing Services',
    description:
      'Professional essay writing, coding projects & dissertation help. Plagiarism-free, on-time delivery. Trusted worldwide.',
    images: [`${SITE_URL}/og-image.png`],
  },

  alternates: {
    canonical: SITE_URL,
  },

  category: 'education',
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} min-h-screen antialiased bg-gray-50 selection:bg-brand-200 selection:text-brand-900`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-gray-900 focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        <JsonLd />
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
      </body>
    </html>
  );
}
