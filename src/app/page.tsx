'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import BlogCard from '@/components/BlogCard';
import AdPlacement from '@/components/AdPlacement';
import { posts } from '@/data/posts';

const categories = [
  { name: 'Crypto News', slug: 'crypto-news', icon: '📰', description: 'Latest developments in the crypto world', count: 0 },
  { name: 'Trading', slug: 'trading', icon: '📈', description: 'Strategies, analysis, and trading tips', count: 0 },
  { name: 'Guides', slug: 'guides', icon: '📚', description: 'Step-by-step crypto education', count: 0 },
  { name: 'Security', slug: 'security', icon: '🔒', description: 'Protect your digital assets', count: 0 },
  { name: 'Web3', slug: 'web3', icon: '🌐', description: 'NFTs, DeFi, and the decentralized web', count: 0 },
  { name: 'Earning', slug: 'earning', icon: '💰', description: 'Ways to earn with cryptocurrency', count: 0 },
];

export default function Home() {
  const featuredPosts = posts.slice(0, 4);
  const latestPosts = posts.slice(4, 10);

  const categoriesWithCount = categories.map(cat => ({
    ...cat,
    count: posts.filter(p => p.categorySlug === cat.slug).length,
  }));

  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.2),_transparent_45%),radial-gradient(circle_at_80%_20%,_rgba(245,158,11,0.15),_transparent_35%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/15 border border-primary-400/30 rounded-full text-primary-200 text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
              </span>
              Trusted daily crypto insights
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 leading-tight">
              Modern Crypto Intelligence
              <span className="block bg-gradient-to-r from-primary-300 to-accent-300 bg-clip-text text-transparent">
                Built for Smart Investors
              </span>
            </h1>
            <p className="text-lg text-dark-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Discover high-quality analysis, practical guides, and market context that keeps readers engaged longer and increases ad visibility.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/blog"
                className="px-8 py-3 bg-primary-500 hover:bg-primary-400 text-white font-semibold rounded-xl transition-all shadow-lg shadow-primary-500/30"
              >
                Explore Articles
              </Link>
              <Link
                href="/about"
                className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl transition-all border border-white/15"
              >
                About Us
              </Link>
            </div>
          </motion.div>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Articles', value: `${posts.length}+` },
              { label: 'Categories', value: '6' },
              { label: 'Updated', value: 'Daily' },
              { label: 'Reading Time', value: '6–11 min' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs uppercase tracking-wide text-dark-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AdPlacement slot="header" />
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Featured Picks</h2>
            <p className="text-dark-400 mt-2">High-engagement articles selected for quality and relevance</p>
          </div>
          <Link href="/blog" className="text-primary-300 hover:text-primary-200 text-sm font-semibold transition-colors">
            View All →
          </Link>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {featuredPosts.map((post, index) => (
            <BlogCard key={post.slug} {...post} index={index} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Explore by Topic</h2>
          <p className="text-dark-400">Structured content hubs that improve discoverability</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categoriesWithCount.map((cat, index) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={`/blog?category=${cat.slug}`}
                className="block p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-primary-400/40 hover:bg-white/[0.06] transition-all group"
              >
                <div className="text-3xl mb-3">{cat.icon}</div>
                <h3 className="text-white font-semibold mb-1 group-hover:text-primary-300 transition-colors">{cat.name}</h3>
                <p className="text-dark-400 text-sm mb-2">{cat.description}</p>
                <span className="text-primary-300 text-xs font-semibold">{cat.count} articles</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Latest Articles</h2>
            <p className="text-dark-400 mt-2">Fresh publishing stream optimized for returning users</p>
          </div>
          <Link href="/blog" className="text-primary-300 hover:text-primary-200 text-sm font-semibold transition-colors">
            View All →
          </Link>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestPosts.map((post, index) => (
            <BlogCard key={post.slug} {...post} index={index} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-primary-500/20 via-dark-900 to-accent-500/20 p-8 sm:p-12 text-center">
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Stay Ahead of the Market</h2>
            <p className="text-dark-200 mb-6 max-w-xl mx-auto">
              Get weekly insights and newly published articles designed for both beginner and advanced crypto readers.
            </p>
            <form className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full sm:flex-1 px-4 py-3 bg-dark-950/70 border border-white/15 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-400 transition-colors"
              />
              <button type="button" className="w-full sm:w-auto px-6 py-3 bg-primary-500 hover:bg-primary-400 text-white font-semibold rounded-xl transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <AdPlacement slot="footer" />
      </div>
    </div>
  );
}
