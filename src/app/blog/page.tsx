'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import BlogCard from '@/components/BlogCard';
import SearchBar from '@/components/SearchBar';
import CategoryFilter from '@/components/CategoryFilter';
import Pagination from '@/components/Pagination';
import AdPlacement from '@/components/AdPlacement';
import { posts } from '@/data/posts';

const POSTS_PER_PAGE = 9;

function BlogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = useMemo(() => {
    let result = posts;
    
    if (activeCategory !== 'all') {
      result = result.filter(post => post.categorySlug === activeCategory);
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(post =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    return result;
  }, [searchQuery, activeCategory]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 rounded-3xl border border-white/10 bg-gradient-to-br from-primary-500/15 via-white/[0.02] to-accent-500/10 p-8 md:p-12"
      >
        <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">ChainPulse Blog</h1>
        <p className="text-dark-300 max-w-2xl">
          Explore premium crypto content designed for deep engagement: market news, trading playbooks, security guides, and Web3 trends.
        </p>
      </motion.div>

      <AdPlacement slot="header" className="mb-8" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
        <SearchBar onSearch={handleSearch} />
      </div>
      <div className="mb-8">
        <CategoryFilter activeCategory={activeCategory} onCategoryChange={handleCategoryChange} />
      </div>

      <p className="text-dark-400 text-sm mb-6">
        Showing {paginatedPosts.length} of {filteredPosts.length} articles
      </p>

      {paginatedPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedPosts.map((post, index) => (
            <BlogCard key={post.slug} {...post} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 rounded-2xl border border-white/10 bg-white/[0.02]">
          <p className="text-dark-300 text-lg">No articles found matching your criteria.</p>
          <button
            onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
            className="mt-4 text-primary-300 hover:text-primary-200 text-sm font-semibold"
          >
            Clear filters
          </button>
        </div>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      <AdPlacement slot="footer" className="mt-12" />
    </div>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-12 text-center text-dark-400">Loading...</div>}>
      <BlogContent />
    </Suspense>
  );
}
