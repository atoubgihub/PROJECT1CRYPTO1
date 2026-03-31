import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Explore ChainPulse crypto articles on Bitcoin, Ethereum, DeFi, trading, security, and Web3 trends.',
  alternates: {
    canonical: '/blog',
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
