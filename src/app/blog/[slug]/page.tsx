import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { posts } from '@/data/posts';
import AdPlacement from '@/components/AdPlacement';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find(p => p.slug === slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: Array.from(new Set([...post.tags, ...post.keywordCluster])),
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: post.image ? [{ url: post.image, width: 800, height: 500, alt: post.title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find(p => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = posts
    .filter(p => p.categorySlug === post.categorySlug && p.slug !== post.slug)
    .slice(0, 3);
  const internalLinkPosts = posts
    .filter(p => p.slug !== post.slug)
    .sort((a, b) => {
      const aOverlap = a.tags.filter(tag => post.tags.includes(tag)).length;
      const bOverlap = b.tags.filter(tag => post.tags.includes(tag)).length;
      return bOverlap - aOverlap;
    })
    .slice(0, 4);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
  const articleUrl = `https://chainpulse.io/blog/${post.slug}`;
  const isoPublishedDate = new Date(post.date).toISOString();
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://chainpulse.io/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://chainpulse.io/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    image: post.image || undefined,
    datePublished: isoPublishedDate,
    dateModified: isoPublishedDate,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'ChainPulse',
      url: 'https://chainpulse.io',
      logo: {
        '@type': 'ImageObject',
        url: 'https://chainpulse.io/icon-512x512.png',
      },
    },
    articleSection: post.category,
    keywords: [...post.tags, ...post.keywordCluster].join(', '),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  };

  const categoryColors: Record<string, string> = {
    'Crypto News': 'bg-blue-500/20 text-blue-400',
    'Trading': 'bg-green-500/20 text-green-400',
    'Guides': 'bg-purple-500/20 text-purple-400',
    'Security': 'bg-red-500/20 text-red-400',
    'Web3': 'bg-accent-500/20 text-accent-400',
    'Earning': 'bg-emerald-500/20 text-emerald-400',
  };

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 max-w-3xl">
          <nav className="flex items-center gap-2 text-sm text-dark-400 mb-6">
            <Link href="/" className="hover:text-primary-300 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary-300 transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-dark-400">{post.title}</span>
          </nav>

          <div className="flex items-center gap-3 mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[post.category] || 'bg-primary-500/20 text-primary-300'}`}>
              {post.category}
            </span>
            <span className="text-dark-400 text-sm">{post.date}</span>
            <span className="text-dark-500 text-sm">•</span>
            <span className="text-dark-400 text-sm">{post.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="mb-8 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
              CP
              </div>
              <div>
                <p className="text-white text-sm font-medium">{post.author}</p>
                <p className="text-dark-500 text-xs">Crypto Research &amp; Analysis</p>
              </div>
            </div>
            <span className="hidden sm:block text-xs text-dark-400 rounded-lg border border-white/10 px-3 py-1">SEO optimized article</span>
          </div>

          {post.image ? (
            <div className="relative w-full h-64 sm:h-80 rounded-2xl mb-8 border border-white/10 overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
                priority
              />
            </div>
          ) : (
            <div className={`w-full h-64 sm:h-80 rounded-2xl mb-8 border border-white/10 ${post.thumbnail}`} />
          )}

          <AdPlacement slot="in-article" className="mb-8" />

          <div
            className="article-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-8 pt-8 border-t border-dark-800/50">
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-white/[0.04] border border-white/10 text-dark-300 text-xs rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-semibold text-white mb-3">Keyword Topics</h2>
            <div className="flex flex-wrap gap-2">
              {post.keywordCluster.map((keyword) => (
                <span key={keyword} className="px-3 py-1 bg-primary-500/10 text-primary-200 text-xs rounded-full border border-primary-400/20">
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          <AdPlacement slot="in-article" className="my-8" />

          <section className="mt-10">
            <h2 className="text-xl font-bold text-white mb-4">Keep Reading</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {internalLinkPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="block p-4 rounded-xl border border-white/10 bg-white/[0.03] hover:border-primary-400/30 transition-all"
                >
                  <p className="text-white text-sm font-medium mb-1 line-clamp-2">{p.title}</p>
                  <p className="text-dark-400 text-xs line-clamp-2">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-bold text-white mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {post.faq.map((item) => (
                <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                  <h3 className="text-white font-medium mb-2">{item.question}</h3>
                  <p className="text-dark-300 text-sm leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {relatedPosts.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-bold text-white mb-6">Related Articles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedPosts.map(rp => (
                  <Link key={rp.slug} href={`/blog/${rp.slug}`} className="group block p-4 rounded-xl border border-white/10 bg-white/[0.03] hover:border-primary-400/30 transition-all">
                    <div className="relative w-full h-32 rounded-lg mb-3 border border-white/10 overflow-hidden">
                      {rp.image ? (
                        <Image
                          src={rp.image}
                          alt={rp.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className={`absolute inset-0 ${rp.thumbnail}`} />
                      )}
                    </div>
                    <h3 className="text-white text-sm font-medium group-hover:text-primary-300 transition-colors line-clamp-2">{rp.title}</h3>
                    <p className="text-dark-400 text-xs mt-1">{rp.readTime}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="w-full lg:w-80 space-y-6">
          <div className="sticky top-24 space-y-6">
            <AdPlacement slot="sidebar" />

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-white font-semibold mb-4">Popular Articles</h3>
              <div className="space-y-4">
                {posts.slice(0, 5).map((p, i) => (
                  <Link key={p.slug} href={`/blog/${p.slug}`} className="flex gap-3 group">
                    <span className="text-2xl font-bold text-dark-600 group-hover:text-primary-400 transition-colors">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h4 className="text-dark-200 text-sm font-medium group-hover:text-primary-300 transition-colors line-clamp-2">
                        {p.title}
                      </h4>
                      <p className="text-dark-500 text-xs mt-1">{p.readTime}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-white font-semibold mb-4">Categories</h3>
              <div className="space-y-2">
                {['Crypto News', 'Trading', 'Guides', 'Security', 'Web3', 'Earning'].map(cat => (
                  <Link
                    key={cat}
                    href={`/blog?category=${cat.toLowerCase().replace(/ /g, '-')}`}
                    className="flex items-center justify-between py-2 text-dark-300 hover:text-primary-300 text-sm transition-colors"
                  >
                    <span>{cat}</span>
                    <span className="text-dark-500">{posts.filter(p => p.category === cat).length}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
