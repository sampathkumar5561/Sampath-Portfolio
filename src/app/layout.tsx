import type { Metadata } from 'next';
import { Syne, Space_Grotesk, Space_Mono } from 'next/font/google';
import './globals.css';
import { CMSProvider } from '@/context/CMSContext';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { BlueprintOverlay } from '@/components/BlueprintOverlay';
import { CustomCursor } from '@/components/CustomCursor';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '600', '700', '800'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sampath Kumar • Avant-Garde Architectural Portfolio & Monograph',
  description:
    'Architectural portfolio and monograph of Sampath Kumar. Highlighting sustainable architecture, brutalist monolithic structures, material exploration, climate-responsive design, and architectural photography.',
  keywords: [
    'Sampath Kumar',
    'Architecture Student',
    'Brutalist Architecture',
    'Sustainable Architecture',
    'Syne Typography',
    'Architectural Monograph',
  ],
  authors: [{ name: 'Sampath Kumar' }],
  openGraph: {
    title: 'Sampath Kumar • Avant-Garde Architectural Monograph',
    description:
      'Designing thoughtful spaces through sustainability, raw materials, research, and human experience.',
    type: 'website',
    url: 'https://sampathkumar-arch.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${syne.variable} ${spaceGrotesk.variable} ${spaceMono.variable} scroll-smooth`}
    >
      <body className="antialiased font-sans bg-sandstone-100 text-sandstone-900 dark:bg-obsidian-900 dark:text-sandstone-50 selection:bg-bronze-600 selection:text-white dark:selection:bg-bronze-400 dark:selection:text-black transition-colors duration-300">
        <CMSProvider>
          <CustomCursor />
          <BlueprintOverlay />
          <Navigation />
          <main className="min-h-screen pt-24">{children}</main>
          <Footer />
        </CMSProvider>
      </body>
    </html>
  );
}
