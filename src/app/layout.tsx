import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';
import { MotionRuntime } from '@/components/layout/MotionRuntime';
import { SakuraEffects } from '@/components/effects/SakuraEffects';
import { IntroCurtain } from '@/components/layout/IntroCurtain';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: '/' } } : {}),
  title: 'Cherry Studios',
  description:
    'Cherry Studios, a creative digital studio crafting 3D animation, video production, and web experiences.',
  openGraph: {
    title: 'Cherry Studios',
    description:
      'A creative digital studio crafting 3D animation, video production, and web experiences.',
    siteName: 'Cherry Studios',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Cherry Studios',
    description:
      'A creative digital studio crafting 3D animation, video production, and web experiences.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0e0b0f',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} antialiased`}>
      <body className="min-h-screen">
        <IntroCurtain />
        <SakuraEffects />
        {children}
        <MotionRuntime />
      </body>
    </html>
  );
}
