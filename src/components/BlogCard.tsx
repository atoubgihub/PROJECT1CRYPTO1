import Link from 'next/link';
import Image from 'next/image';

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  thumbnail: string;
  image: string;
  index?: number;
}

const categoryColors: Record<string, string> = {
  'Crypto News': 'bg-blue-500/20 text-blue-400',
  'Trading': 'bg-green-500/20 text-green-400',
  'Guides': 'bg-purple-500/20 text-purple-400',
  'Security': 'bg-red-500/20 text-red-400',
  'Web3': 'bg-accent-500/20 text-accent-400',
  'Earning': 'bg-emerald-500/20 text-emerald-400',
};

export default function BlogCard({ slug, title, excerpt, category, date, readTime, thumbnail, image, index = 0 }: BlogCardProps) {
  return (
    <div
      className="animate-card-in opacity-0"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <Link href={`/blog/${slug}`} className="group block">
        <article className="h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_10px_40px_-25px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1 hover:border-primary-400/40 hover:shadow-[0_20px_45px_-25px_rgba(59,130,246,0.45)]">
          <div className="relative h-52 overflow-hidden">
            {image ? (
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className={`absolute inset-0 ${thumbnail}`} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent" />
            <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur ${categoryColors[category] || 'bg-primary-500/20 text-primary-300'}`}>
              {category}
            </span>
            <span className="absolute top-4 right-4 rounded-full bg-dark-950/70 px-2.5 py-1 text-[11px] font-medium text-dark-200 border border-white/10">
              {readTime}
            </span>
          </div>
          <div className="p-6">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-dark-400">{date}</p>
            <h3 className="text-white font-semibold text-xl leading-snug mb-3 group-hover:text-primary-300 transition-colors line-clamp-2">
              {title}
            </h3>
            <p className="text-dark-300 text-sm leading-relaxed mb-5 line-clamp-3">
              {excerpt}
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-primary-300 font-medium">Read article</span>
              <span className="text-dark-500 group-hover:translate-x-0.5 transition-transform">→</span>
            </div>
          </div>
        </article>
      </Link>
    </div>
  );
}
