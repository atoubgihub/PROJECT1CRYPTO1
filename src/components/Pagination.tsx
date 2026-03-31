'use client';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  
  const getVisiblePages = () => {
    if (totalPages <= 7) return pages;
    if (currentPage <= 3) return [...pages.slice(0, 5), -1, totalPages];
    if (currentPage >= totalPages - 2) return [1, -1, ...pages.slice(totalPages - 5)];
    return [1, -1, currentPage - 1, currentPage, currentPage + 1, -1, totalPages];
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-2 w-fit mx-auto">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-2 rounded-lg text-sm font-medium text-dark-300 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        ← Prev
      </button>
      {getVisiblePages().map((page, i) =>
        page === -1 ? (
          <span key={`dots-${i}`} className="px-2 text-dark-500">...</span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
              className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                currentPage === page
                  ? 'bg-primary-500 text-white shadow shadow-primary-500/25'
                  : 'text-dark-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {page}
          </button>
        )
      )}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-2 rounded-lg text-sm font-medium text-dark-300 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        Next →
      </button>
    </div>
  );
}
