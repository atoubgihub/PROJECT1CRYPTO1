import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
    { media: '(prefers-color-scheme: light)', color: '#3b82f6' },
  ],
};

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
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ChainPulse',
  url: 'https://chainpulse.io',
  logo: 'https://chainpulse.io/icon-512x512.png',
  description:
    'Trusted source for crypto news, blockchain education, trading strategies, and market analysis.',
  sameAs: [
    'https://twitter.com/chainpulse',
    'https://discord.gg/chainpulse',
    'https://t.me/chainpulse',
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'ChainPulse',
  url: 'https://chainpulse.io',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://chainpulse.io/blog?search={search_term_string}',
    'query-input': 'required name=search_term_string',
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
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c'),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, '\\u003c'),
          }}
        />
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
