import type { Metadata, Viewport } from 'next';
import { Manrope, Cormorant_Garamond, Fraunces } from 'next/font/google';
import './globals.css';
import { MotionRuntime } from '@/components/layout/MotionRuntime';
import { SakuraEffects } from '@/components/effects/SakuraEffects';
import { IntroCurtain } from '@/components/layout/IntroCurtain';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
});

const syne = Fraunces({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['600', '700'],
});

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'Cherry Studios',
  description:
    'Cherry Studios — A creative digital studio crafting 3D animation, video production, and web experiences.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0e0b0f',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${syne.variable} ${cormorant.variable} antialiased`}
    >
      <body className="min-h-screen">
        <IntroCurtain />
        <SakuraEffects />
        {children}
        <MotionRuntime />
      </body>
    </html>
  );
}
