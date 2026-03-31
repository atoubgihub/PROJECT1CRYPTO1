import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://chainpulse.io'),
  title: {
    default: 'ChainPulse - Your Pulse on the Blockchain',
    template: '%s | ChainPulse',
  },
  alternates: {
    canonical: '/',
  },
  description: 'ChainPulse is your trusted source for crypto news, blockchain education, trading strategies, and market analysis. Stay ahead with expert insights on Bitcoin, Ethereum, DeFi, NFTs, and Web3.',
  keywords: ['crypto', 'blockchain', 'bitcoin', 'ethereum', 'cryptocurrency', 'DeFi', 'NFT', 'Web3', 'trading', 'investing'],
  authors: [{ name: 'ChainPulse Team' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://chainpulse.io',
    siteName: 'ChainPulse',
    title: 'ChainPulse - Your Pulse on the Blockchain',
    description: 'Your trusted source for crypto news, blockchain education, and market analysis.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ChainPulse - Your Pulse on the Blockchain',
    description: 'Your trusted source for crypto news, blockchain education, and market analysis.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='light'||(!t&&!window.matchMedia('(prefers-color-scheme:dark)').matches))document.documentElement.classList.add('theme-light')}catch(e){}`,
          }}
        />
      </head>
      <body className={`${inter.className} bg-dark-950 text-dark-200 antialiased`}>
        <Navbar />
        <main className="min-h-screen pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
