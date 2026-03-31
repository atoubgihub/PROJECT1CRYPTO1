import { Metadata } from 'next';
import AdPlacement from '@/components/AdPlacement';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about ChainPulse - your trusted source for crypto news, blockchain education, and market analysis. Meet our team and discover our mission.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">About ChainPulse</h1>
      
      <div className="prose prose-invert max-w-none">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary-600/20 to-accent-600/20 border border-primary-500/20 rounded-2xl p-8 mb-12">
          <p className="text-lg text-dark-200 leading-relaxed m-0">
            ChainPulse is a premier cryptocurrency and blockchain media platform dedicated to providing 
            accurate, insightful, and actionable content for everyone from curious beginners to seasoned traders. 
            We believe that understanding blockchain technology and cryptocurrency shouldn&apos;t require a computer 
            science degree — it just requires the right guide.
          </p>
        </div>

        {/* Mission */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
          <p className="text-dark-300 leading-relaxed mb-4">
            At ChainPulse, our mission is to democratize crypto knowledge. The blockchain revolution is transforming 
            finance, technology, and society — but the space is often cluttered with hype, misinformation, and overly 
            technical jargon. We cut through the noise to deliver content that is clear, honest, and genuinely useful.
          </p>
          <p className="text-dark-300 leading-relaxed mb-4">
            We aim to empower our readers to make informed decisions about cryptocurrency investing, understand emerging 
            technologies like DeFi, NFTs, and Web3, and navigate the rapidly evolving digital asset landscape with 
            confidence and clarity.
          </p>
        </section>

        {/* What We Cover */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">What We Cover</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-dark-900 border border-dark-800/50 rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">📰 Crypto News</h3>
              <p className="text-dark-400 text-sm">Breaking news, market movements, and analysis of the events shaping the crypto industry.</p>
            </div>
            <div className="bg-dark-900 border border-dark-800/50 rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">📈 Trading Strategies</h3>
              <p className="text-dark-400 text-sm">Expert trading insights, technical analysis guides, and risk management techniques.</p>
            </div>
            <div className="bg-dark-900 border border-dark-800/50 rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">📚 Educational Guides</h3>
              <p className="text-dark-400 text-sm">Beginner-friendly explanations of blockchain concepts, wallets, exchanges, and more.</p>
            </div>
            <div className="bg-dark-900 border border-dark-800/50 rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">🔒 Security Tips</h3>
              <p className="text-dark-400 text-sm">Essential security practices to protect your digital assets from scams and hackers.</p>
            </div>
            <div className="bg-dark-900 border border-dark-800/50 rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">🌐 Web3 &amp; NFTs</h3>
              <p className="text-dark-400 text-sm">Coverage of the decentralized web, NFT marketplaces, DeFi protocols, and emerging trends.</p>
            </div>
            <div className="bg-dark-900 border border-dark-800/50 rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">💰 Earning Opportunities</h3>
              <p className="text-dark-400 text-sm">Honest guides on staking, airdrops, yield farming, and other ways to earn with crypto.</p>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">Our Values</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">🎯</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Accuracy First</h3>
                <p className="text-dark-400 text-sm">Every piece of content is thoroughly researched and fact-checked. We cite our sources and correct errors promptly.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">💡</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Clarity Over Complexity</h3>
                <p className="text-dark-400 text-sm">We break down complex topics into digestible, easy-to-understand content without sacrificing depth.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">⚖️</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Honest &amp; Unbiased</h3>
                <p className="text-dark-400 text-sm">We don&apos;t shill projects or sugarcoat risks. Our content includes honest pros, cons, and real talk about the volatility of crypto markets.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">🤝</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Community Driven</h3>
                <p className="text-dark-400 text-sm">We listen to our readers. Your questions, feedback, and suggestions shape the content we create.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">Our Team</h2>
          <p className="text-dark-300 leading-relaxed mb-6">
            ChainPulse is powered by a dedicated team of crypto enthusiasts, blockchain researchers, experienced traders, 
            and technical writers who live and breathe this space. Our diverse backgrounds in finance, technology, and 
            journalism allow us to deliver well-rounded perspectives on every topic we cover.
          </p>
          <p className="text-dark-300 leading-relaxed">
            We&apos;ve been in the trenches through bull runs and bear markets alike. That real-world experience is baked 
            into every article, guide, and analysis we publish. When we talk about risk management or the emotional 
            rollercoaster of trading, we speak from experience — not just theory.
          </p>
        </section>

        {/* Disclaimer */}
        <section className="bg-dark-900 border border-dark-800/50 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-3">Important Disclaimer</h2>
          <p className="text-dark-400 text-sm leading-relaxed">
            ChainPulse is an educational and informational platform. Nothing published on this site constitutes 
            financial, investment, legal, or tax advice. Cryptocurrency investments carry significant risk, including 
            the potential loss of your entire investment. Always do your own research (DYOR) and consult with a 
            qualified financial advisor before making any investment decisions. Past performance is not indicative 
            of future results.
          </p>
        </section>
      </div>

      <AdPlacement slot="footer" className="mt-12" />
    </div>
  );
}
