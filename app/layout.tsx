import type { Metadata } from 'next';
import { Bebas_Neue, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import MagneticCursor from '@/components/MagneticCursor';

const display = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap'
});

const sans = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap'
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap'
});

export const metadata: Metadata = {
  title: {
    default: 'CGTTA · Chhattisgarh Table Tennis Association',
    template: '%s · CGTTA'
  },
  description:
    'Official body governing Table Tennis in Chhattisgarh. Recognized by TTFI, Chhattisgarh Olympic Association, and the Government of Chhattisgarh.',
  keywords: ['CGTTA', 'Chhattisgarh Table Tennis', 'Raipur table tennis', 'TTFI', 'state championship'],
  openGraph: {
    title: 'CGTTA · Chhattisgarh Table Tennis Association',
    description: 'Developing Table Tennis across Chhattisgarh since registration. Recognized by TTFI.',
    type: 'website',
    locale: 'en_IN'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="bg-ink-950 text-bone min-h-screen grain">
        <SmoothScroll>
          <MagneticCursor />
          <Navigation />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
