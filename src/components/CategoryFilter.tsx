'use client';

const categories = [
  { id: 'all', label: 'All Posts' },
  { id: 'crypto-news', label: 'Crypto News' },
  { id: 'trading', label: 'Trading' },
  { id: 'guides', label: 'Guides' },
  { id: 'security', label: 'Security' },
  { id: 'web3', label: 'Web3 & NFTs' },
  { id: 'earning', label: 'Earning' },
];

interface CategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-2">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onCategoryChange(cat.id)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            activeCategory === cat.id
              ? 'bg-primary-500 text-white shadow shadow-primary-500/30'
              : 'text-dark-300 hover:text-white hover:bg-white/10'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
