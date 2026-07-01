import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Rishab Bhardwaj | Digital Growth Partner',
  description: 'Your Digital Growth Partner. I help businesses build powerful websites, improve online visibility, run growth-focused campaigns, and convert visitors into real customers.',
  openGraph: {
    title: 'Rishab Bhardwaj | Digital Growth Partner',
    description: 'Your Digital Growth Partner. Web Development & Digital Marketing Expert.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rishab Bhardwaj | Digital Growth Partner',
    description: 'Your Digital Growth Partner. Web Development & Digital Marketing Expert.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
