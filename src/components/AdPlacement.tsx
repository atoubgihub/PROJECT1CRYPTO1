interface AdPlacementProps {
  slot: 'header' | 'sidebar' | 'in-article' | 'footer';
  className?: string;
}

export default function AdPlacement({ slot, className = '' }: AdPlacementProps) {
  const sizes: Record<string, string> = {
    header: 'h-[90px] w-full max-w-[728px]',
    sidebar: 'h-[600px] w-full max-w-[300px]',
    'in-article': 'h-[250px] w-full max-w-[336px]',
    footer: 'h-[90px] w-full max-w-[728px]',
  };

  return (
    <div className={`ad-container mx-auto ${sizes[slot]} ${className}`}>
      <div className="w-full h-full rounded-xl border border-dashed border-white/20 bg-white/[0.03] flex items-center justify-center">
        <span className="text-xs font-semibold uppercase tracking-wide text-dark-500">Advertisement</span>
      </div>
    </div>
  );
}
