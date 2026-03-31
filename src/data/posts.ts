import { slugify } from '@/lib/utils';

type CategorySlug = 'crypto-news' | 'trading' | 'guides' | 'security' | 'web3' | 'earning';

interface PostSeed {
  title: string;
  excerpt: string;
  categorySlug: CategorySlug;
  tags: string[];
  date: string;
  readTime: string;
  focus: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  categorySlug: CategorySlug;
  tags: string[];
  author: string;
  date: string;
  readTime: string;
  thumbnail: string;
  metaTitle: string;
  metaDescription: string;
  keywordCluster: string[];
  faq: Array<{
    question: string;
    answer: string;
  }>;
}

const categoryBySlug: Record<CategorySlug, { name: string; thumbnail: string }> = {
  'crypto-news': {
    name: 'Crypto News',
    thumbnail: 'bg-gradient-to-br from-blue-500 to-cyan-500',
  },
  trading: {
    name: 'Trading',
    thumbnail: 'bg-gradient-to-br from-emerald-500 to-lime-500',
  },
  guides: {
    name: 'Guides',
    thumbnail: 'bg-gradient-to-br from-violet-500 to-purple-500',
  },
  security: {
    name: 'Security',
    thumbnail: 'bg-gradient-to-br from-rose-500 to-red-500',
  },
  web3: {
    name: 'Web3',
    thumbnail: 'bg-gradient-to-br from-fuchsia-500 to-indigo-500',
  },
  earning: {
    name: 'Earning',
    thumbnail: 'bg-gradient-to-br from-amber-500 to-orange-500',
  },
};

const author = 'ChainPulse Editorial Team';

const keywordClustersByCategory: Record<CategorySlug, string[]> = {
  'crypto-news': ['crypto market news', 'bitcoin analysis', 'ethereum news', 'altcoin trends'],
  trading: ['crypto trading strategy', 'risk management', 'technical analysis', 'trade execution'],
  guides: ['crypto for beginners', 'blockchain education', 'how to invest in crypto', 'crypto research'],
  security: ['crypto wallet security', 'avoid crypto scams', 'seed phrase protection', 'self custody'],
  web3: ['web3 trends', 'defi explained', 'nft utility', 'onchain ecosystem'],
  earning: ['earn passive crypto income', 'staking rewards', 'defi yield', 'crypto income strategies'],
};

const postSeeds: PostSeed[] = [
  {
    title: 'Bitcoin ETF Flows: What This Week Means for Retail Investors',
    excerpt: 'ETF inflows and outflows can shift short-term sentiment quickly. Here is how to read the data without overreacting.',
    categorySlug: 'crypto-news',
    tags: ['bitcoin', 'etf', 'market-analysis', 'investing'],
    date: 'March 31, 2026',
    readTime: '8 min read',
    focus: 'interpreting daily ETF data with a long-term mindset',
  },
  {
    title: 'Ethereum Pectra Upgrade: Key Changes and Timeline',
    excerpt: 'A practical breakdown of the Pectra roadmap, validator impact, and what users should monitor before rollout.',
    categorySlug: 'crypto-news',
    tags: ['ethereum', 'network-upgrade', 'staking', 'roadmap'],
    date: 'March 30, 2026',
    readTime: '9 min read',
    focus: 'separating confirmed upgrades from speculation',
  },
  {
    title: 'Solana Fee Trends in 2026: Is Activity Sustainable?',
    excerpt: 'Lower costs attract users, but fee stability and network demand still matter for long-term growth.',
    categorySlug: 'crypto-news',
    tags: ['solana', 'fees', 'on-chain', 'adoption'],
    date: 'March 29, 2026',
    readTime: '7 min read',
    focus: 'comparing growth metrics with network health',
  },
  {
    title: 'How to Build a Risk-First Crypto Trading Plan',
    excerpt: 'Most losses come from poor position sizing. Build rules before entering any market.',
    categorySlug: 'trading',
    tags: ['trading-plan', 'risk-management', 'position-sizing', 'strategy'],
    date: 'March 28, 2026',
    readTime: '10 min read',
    focus: 'setting hard limits before profits are on the table',
  },
  {
    title: 'Dollar-Cost Averaging vs Swing Entries: Which Fits Your Personality?',
    excerpt: 'Choose an approach that matches your schedule, stress tolerance, and conviction level.',
    categorySlug: 'trading',
    tags: ['dca', 'swing-trading', 'portfolio', 'behavior'],
    date: 'March 27, 2026',
    readTime: '8 min read',
    focus: 'matching strategy to consistency and temperament',
  },
  {
    title: 'Spot vs Futures in Crypto: Hidden Costs Traders Ignore',
    excerpt: 'Funding rates, liquidation risk, and execution quality can erase gains even when direction is correct.',
    categorySlug: 'trading',
    tags: ['spot', 'futures', 'leverage', 'costs'],
    date: 'March 26, 2026',
    readTime: '8 min read',
    focus: 'understanding full trade cost beyond entry and exit',
  },
  {
    title: 'Crypto Wallet Security Checklist for 2026',
    excerpt: 'A practical checklist covering backups, device hygiene, phishing defenses, and emergency recovery.',
    categorySlug: 'security',
    tags: ['wallet', 'security', 'seed-phrase', 'self-custody'],
    date: 'March 25, 2026',
    readTime: '9 min read',
    focus: 'turning security habits into a repeatable routine',
  },
  {
    title: 'How to Avoid Rug Pulls: Red Flags in Token Launches',
    excerpt: 'Tokenomics, liquidity locks, and team behavior can reveal risk before you buy.',
    categorySlug: 'security',
    tags: ['rug-pull', 'tokenomics', 'due-diligence', 'scams'],
    date: 'March 24, 2026',
    readTime: '8 min read',
    focus: 'spotting avoidable risks before capital is exposed',
  },
  {
    title: 'Best Hardware Wallet Setup: Beginner to Pro',
    excerpt: 'A setup path that scales from your first device to a multi-wallet security architecture.',
    categorySlug: 'security',
    tags: ['hardware-wallet', 'cold-storage', 'backup', 'opsec'],
    date: 'March 23, 2026',
    readTime: '11 min read',
    focus: 'creating layered security without unnecessary complexity',
  },
  {
    title: 'DeFi Yield Farming in 2026: Reward vs Smart Contract Risk',
    excerpt: 'APR looks attractive, but protocol risk and liquidity depth decide your true return.',
    categorySlug: 'web3',
    tags: ['defi', 'yield-farming', 'smart-contracts', 'risk'],
    date: 'March 22, 2026',
    readTime: '9 min read',
    focus: 'evaluating yield opportunities with downside awareness',
  },
  {
    title: 'NFT Royalties Today: What Creators and Collectors Should Expect',
    excerpt: 'Marketplace policies keep changing. Learn how royalty mechanics affect both trading and creator revenue.',
    categorySlug: 'web3',
    tags: ['nft', 'royalties', 'marketplaces', 'creators'],
    date: 'March 21, 2026',
    readTime: '7 min read',
    focus: 'adapting to platform-level policy shifts',
  },
  {
    title: 'What Is Account Abstraction and Why It Matters for UX',
    excerpt: 'Account abstraction can reduce friction and make self-custody more usable for mainstream users.',
    categorySlug: 'web3',
    tags: ['account-abstraction', 'wallet-ux', 'ethereum', 'onboarding'],
    date: 'March 20, 2026',
    readTime: '8 min read',
    focus: 'bridging technical innovation and daily user experience',
  },
  {
    title: 'Top Staking Strategies for Long-Term Holders',
    excerpt: 'Compare lockups, validator quality, and inflation dynamics before chasing headline APY.',
    categorySlug: 'earning',
    tags: ['staking', 'apy', 'validators', 'long-term'],
    date: 'March 19, 2026',
    readTime: '8 min read',
    focus: 'optimizing yield while protecting principal',
  },
  {
    title: 'How Crypto Airdrops Really Work (and Why Most Users Miss Them)',
    excerpt: 'Eligibility often depends on consistent behavior over time, not one-time transactions.',
    categorySlug: 'earning',
    tags: ['airdrops', 'eligibility', 'on-chain-activity', 'rewards'],
    date: 'March 18, 2026',
    readTime: '7 min read',
    focus: 'building sustainable habits for future eligibility',
  },
  {
    title: 'Passive Income with Stablecoins: 5 Safer Approaches',
    excerpt: 'Stable yields still carry risk. Diversify protocols and understand custody before depositing funds.',
    categorySlug: 'earning',
    tags: ['stablecoins', 'passive-income', 'defi', 'risk-control'],
    date: 'March 17, 2026',
    readTime: '9 min read',
    focus: 'prioritizing reliability over maximum APY',
  },
  {
    title: 'Stablecoin Regulation Watch: What Could Change Next',
    excerpt: 'Regulatory updates may affect liquidity, exchange support, and user access across regions.',
    categorySlug: 'crypto-news',
    tags: ['stablecoins', 'regulation', 'policy', 'markets'],
    date: 'March 16, 2026',
    readTime: '8 min read',
    focus: 'tracking policy impact before it reaches retail interfaces',
  },
  {
    title: 'Layer 2 Adoption Report: Winners, Risks, and User Tradeoffs',
    excerpt: 'Faster transactions are great, but bridge trust assumptions and data availability still matter.',
    categorySlug: 'crypto-news',
    tags: ['layer2', 'ethereum', 'scaling', 'adoption'],
    date: 'March 15, 2026',
    readTime: '9 min read',
    focus: 'choosing networks based on real usage needs',
  },
  {
    title: 'Token Unlock Calendars: How to Price Dilution Risk',
    excerpt: 'Supply expansion events can pressure price action. Plan entries around unlock schedules.',
    categorySlug: 'crypto-news',
    tags: ['tokenomics', 'unlocks', 'supply', 'analysis'],
    date: 'March 14, 2026',
    readTime: '7 min read',
    focus: 'integrating dilution into valuation decisions',
  },
  {
    title: 'Reading Candlestick Structure Without Overfitting',
    excerpt: 'Candles are useful context, not prediction magic. Combine them with trend and volume.',
    categorySlug: 'trading',
    tags: ['candlesticks', 'price-action', 'technical-analysis', 'context'],
    date: 'March 13, 2026',
    readTime: '8 min read',
    focus: 'improving signal quality with multi-factor confirmation',
  },
  {
    title: 'Support and Resistance Zones: Practical Chart Workflow',
    excerpt: 'A repeatable method to mark levels, test reactions, and avoid impulsive entries.',
    categorySlug: 'trading',
    tags: ['support-resistance', 'charts', 'workflow', 'execution'],
    date: 'March 12, 2026',
    readTime: '8 min read',
    focus: 'converting chart theory into actionable routines',
  },
  {
    title: 'How to Create Your First Crypto Portfolio Policy',
    excerpt: 'Write allocation, rebalance, and risk rules in advance to reduce emotional decision-making.',
    categorySlug: 'guides',
    tags: ['portfolio', 'allocation', 'rebalancing', 'planning'],
    date: 'March 11, 2026',
    readTime: '9 min read',
    focus: 'building discipline through predefined rules',
  },
  {
    title: 'Understand Gas Fees Before You Bridge or Swap',
    excerpt: 'Gas spikes can ruin small transactions. Timing and network choice make a major difference.',
    categorySlug: 'guides',
    tags: ['gas-fees', 'bridging', 'swaps', 'cost-control'],
    date: 'March 10, 2026',
    readTime: '7 min read',
    focus: 'planning transactions to minimize avoidable friction',
  },
  {
    title: 'What Is Proof of Reserves? A User-Friendly Breakdown',
    excerpt: 'Proof of reserves improves transparency, but it is not a complete solvency audit.',
    categorySlug: 'guides',
    tags: ['proof-of-reserves', 'exchanges', 'transparency', 'custody'],
    date: 'March 9, 2026',
    readTime: '8 min read',
    focus: 'understanding what reserve reports can and cannot prove',
  },
  {
    title: 'Common Phishing Scams Targeting Crypto Users',
    excerpt: 'From fake wallet updates to spoofed support agents, phishing remains the top retail threat.',
    categorySlug: 'security',
    tags: ['phishing', 'scams', 'wallet-security', 'fraud'],
    date: 'March 8, 2026',
    readTime: '8 min read',
    focus: 'recognizing social engineering before it escalates',
  },
  {
    title: '2FA vs Passkeys for Exchanges: Which Is Safer?',
    excerpt: 'Both methods improve account security, but implementation details determine real protection.',
    categorySlug: 'security',
    tags: ['2fa', 'passkeys', 'exchange-security', 'authentication'],
    date: 'March 7, 2026',
    readTime: '7 min read',
    focus: 'choosing practical authentication layers for daily use',
  },
  {
    title: 'How to Secure Seed Phrase Backups Across Locations',
    excerpt: 'Redundancy matters, but so does access control. Design backups for both safety and recovery.',
    categorySlug: 'security',
    tags: ['seed-phrase', 'backups', 'recovery', 'custody'],
    date: 'March 6, 2026',
    readTime: '9 min read',
    focus: 'balancing resilience and privacy in backup planning',
  },
  {
    title: 'Real Utility NFTs: Beyond Profile Pictures',
    excerpt: 'Membership, identity, and access rights are where NFTs can create sustainable value.',
    categorySlug: 'web3',
    tags: ['nft-utility', 'token-gating', 'community', 'web3'],
    date: 'March 5, 2026',
    readTime: '7 min read',
    focus: 'separating speculative hype from durable utility',
  },
  {
    title: 'DeFi Lending 101: Collateral, Liquidation, and Rates',
    excerpt: 'Learn the core mechanics behind decentralized borrowing before opening your first position.',
    categorySlug: 'web3',
    tags: ['defi-lending', 'collateral', 'liquidation', 'rates'],
    date: 'March 4, 2026',
    readTime: '9 min read',
    focus: 'understanding liquidation math before borrowing',
  },
  {
    title: 'DAO Governance Basics for New Community Members',
    excerpt: 'Voting power, delegation, and proposal quality define whether governance works in practice.',
    categorySlug: 'web3',
    tags: ['dao', 'governance', 'voting', 'community'],
    date: 'March 3, 2026',
    readTime: '8 min read',
    focus: 'participating effectively in decentralized decision-making',
  },
  {
    title: 'How to Earn with Liquidity Provision Without Chasing Hype',
    excerpt: 'Fees can be attractive, but impermanent loss and token volatility require clear guardrails.',
    categorySlug: 'earning',
    tags: ['liquidity-provision', 'amm', 'impermanent-loss', 'yield'],
    date: 'March 2, 2026',
    readTime: '9 min read',
    focus: 'assessing pool quality before allocating capital',
  },
  {
    title: 'Running a Validator Node: Costs, Rewards, and Reality',
    excerpt: 'Validator rewards are not free money. Understand infrastructure, uptime, and slashing risk.',
    categorySlug: 'earning',
    tags: ['validator', 'node', 'staking', 'infrastructure'],
    date: 'March 1, 2026',
    readTime: '10 min read',
    focus: 'evaluating validator operations as a business decision',
  },
  {
    title: 'Liquidity Mining Strategies in Sideways Markets',
    excerpt: 'When volatility drops, fee capture and pair selection matter more than token incentives.',
    categorySlug: 'earning',
    tags: ['liquidity-mining', 'defi', 'market-cycle', 'strategy'],
    date: 'February 28, 2026',
    readTime: '8 min read',
    focus: 'adapting incentive strategies to different market regimes',
  },
  {
    title: 'Macroeconomic Signals Crypto Investors Should Track Weekly',
    excerpt: 'Rates, liquidity, and dollar strength can reshape crypto narratives faster than social sentiment.',
    categorySlug: 'crypto-news',
    tags: ['macro', 'interest-rates', 'dxy', 'market-context'],
    date: 'February 27, 2026',
    readTime: '8 min read',
    focus: 'connecting traditional macro data with crypto behavior',
  },
  {
    title: 'On-Chain Metrics That Actually Help Decision-Making',
    excerpt: 'Not every dashboard metric is useful. Focus on indicators with clear market behavior links.',
    categorySlug: 'guides',
    tags: ['on-chain', 'metrics', 'analysis', 'signal'],
    date: 'February 26, 2026',
    readTime: '8 min read',
    focus: 'prioritizing metrics that improve conviction and timing',
  },
  {
    title: 'Institutional Custody Trends and What Retail Can Learn',
    excerpt: 'Custody standards used by institutions offer practical lessons for everyday holders.',
    categorySlug: 'crypto-news',
    tags: ['custody', 'institutions', 'security-standards', 'best-practices'],
    date: 'February 25, 2026',
    readTime: '7 min read',
    focus: 'translating enterprise-grade habits into personal custody',
  },
  {
    title: 'Swing Trading Crypto in Volatile Conditions',
    excerpt: 'A checklist-driven swing process can reduce impulsive overtrading during rapid moves.',
    categorySlug: 'trading',
    tags: ['swing-trading', 'volatility', 'checklist', 'discipline'],
    date: 'February 24, 2026',
    readTime: '9 min read',
    focus: 'staying systematic when markets move fast',
  },
  {
    title: 'Stop-Loss Placement Mistakes That Hurt Performance',
    excerpt: 'Tight stops and random levels can sabotage good setups. Place stops where your thesis fails.',
    categorySlug: 'trading',
    tags: ['stop-loss', 'risk-management', 'trade-setup', 'execution'],
    date: 'February 23, 2026',
    readTime: '7 min read',
    focus: 'using invalidation logic instead of arbitrary distances',
  },
  {
    title: 'How to Backtest a Crypto Strategy with Simple Rules',
    excerpt: 'You do not need advanced tooling to test ideas. Start with clear assumptions and clean data.',
    categorySlug: 'trading',
    tags: ['backtesting', 'strategy', 'data', 'evaluation'],
    date: 'February 22, 2026',
    readTime: '10 min read',
    focus: 'building evidence before risking live capital',
  },
  {
    title: 'Crypto Tax Basics: Records Every Investor Should Keep',
    excerpt: 'Accurate logs reduce stress and errors at tax time, especially for active wallets.',
    categorySlug: 'guides',
    tags: ['crypto-tax', 'recordkeeping', 'compliance', 'portfolio'],
    date: 'February 21, 2026',
    readTime: '8 min read',
    focus: 'organizing transaction history for clean reporting',
  },
  {
    title: 'How to Read a Token Whitepaper Like an Analyst',
    excerpt: 'Evaluate utility, token distribution, and roadmap assumptions before joining any project.',
    categorySlug: 'guides',
    tags: ['whitepaper', 'token-analysis', 'due-diligence', 'research'],
    date: 'February 20, 2026',
    readTime: '9 min read',
    focus: 'stress-testing project claims with structured questions',
  },
  {
    title: 'Beginner Guide to Crypto Bridges and Cross-Chain Transfers',
    excerpt: 'Bridges are useful but introduce trust and execution risks. Learn safe transfer habits.',
    categorySlug: 'guides',
    tags: ['bridges', 'cross-chain', 'transfers', 'safety'],
    date: 'February 19, 2026',
    readTime: '8 min read',
    focus: 'moving assets safely across ecosystems',
  },
  {
    title: 'Smart Contract Audits: What a Passed Report Does Not Guarantee',
    excerpt: 'Audits reduce risk but do not eliminate it. Understand coverage limits and ongoing exposure.',
    categorySlug: 'guides',
    tags: ['smart-contract-audit', 'security', 'defi', 'risk'],
    date: 'February 18, 2026',
    readTime: '8 min read',
    focus: 'interpreting audit findings with realistic expectations',
  },
  {
    title: 'How to Use Multisig Wallets for Team Treasury Security',
    excerpt: 'Multisig setups improve governance and reduce single-point failure in shared treasury operations.',
    categorySlug: 'security',
    tags: ['multisig', 'treasury', 'governance', 'wallet-security'],
    date: 'February 17, 2026',
    readTime: '9 min read',
    focus: 'hardening organizational custody with approval workflows',
  },
  {
    title: 'Detecting Fake Giveaways and Social Media Impersonators',
    excerpt: 'Impersonation scams rely on urgency and emotion. Slow down and verify before interacting.',
    categorySlug: 'security',
    tags: ['giveaway-scams', 'impersonation', 'social-media', 'verification'],
    date: 'February 16, 2026',
    readTime: '7 min read',
    focus: 'using verification steps to block common scam paths',
  },
  {
    title: 'Web3 Identity: Wallet Reputation, Privacy, and Tradeoffs',
    excerpt: 'Portable identity can unlock better products, but users should understand privacy implications.',
    categorySlug: 'web3',
    tags: ['web3-identity', 'reputation', 'privacy', 'wallet-data'],
    date: 'February 15, 2026',
    readTime: '8 min read',
    focus: 'balancing personalization and on-chain privacy',
  },
  {
    title: 'Metaverse Economy Trends: Hype, Utility, and Revenue Models',
    excerpt: 'Successful virtual economies rely on retention and creator incentives, not hype cycles.',
    categorySlug: 'web3',
    tags: ['metaverse', 'economy', 'creators', 'business-models'],
    date: 'February 14, 2026',
    readTime: '8 min read',
    focus: 'evaluating virtual economy durability beyond narratives',
  },
  {
    title: 'Restaking Explained: New Yield Layer or New Risk Layer?',
    excerpt: 'Restaking may increase yield opportunities, but it can also compound protocol dependency risk.',
    categorySlug: 'web3',
    tags: ['restaking', 'yield', 'ethereum', 'protocol-risk'],
    date: 'February 13, 2026',
    readTime: '9 min read',
    focus: 'assessing stacked risk in multi-layer staking systems',
  },
  {
    title: 'Earning from Play-to-Earn Games Without Burnout',
    excerpt: 'Treat P2E like a small business: track time, costs, and net rewards objectively.',
    categorySlug: 'earning',
    tags: ['play-to-earn', 'gaming', 'rewards', 'time-management'],
    date: 'February 12, 2026',
    readTime: '7 min read',
    focus: 'measuring real returns after effort and fees',
  },
  {
    title: 'Choosing a Crypto Cashback Card: Features That Matter',
    excerpt: 'Reward rates are only part of the story. Fees, lockups, and spend categories determine value.',
    categorySlug: 'earning',
    tags: ['cashback', 'crypto-card', 'rewards', 'consumer-tools'],
    date: 'February 11, 2026',
    readTime: '7 min read',
    focus: 'comparing card offers with realistic spending behavior',
  },
  {
    title: 'Building a Monthly Crypto Income Plan You Can Sustain',
    excerpt: 'Reliable income comes from diversification, realistic targets, and strict downside controls.',
    categorySlug: 'earning',
    tags: ['income-plan', 'yield', 'portfolio-strategy', 'discipline'],
    date: 'February 10, 2026',
    readTime: '9 min read',
    focus: 'creating a durable framework instead of chasing short-term spikes',
  },
];

function createMetaDescription(excerpt: string): string {
  return excerpt.length <= 155 ? excerpt : `${excerpt.slice(0, 152)}...`;
}

function buildContent(seed: PostSeed, categoryName: string): string {
  return `
    <p>${seed.excerpt}</p>
    <h2>Why this topic matters now</h2>
    <p>This article focuses on ${seed.focus}. Market conditions evolve quickly, so having a clear framework helps you avoid reactive decisions and stay consistent.</p>
    <h2>Core points to understand</h2>
    <ul>
      <li>Define your objective before taking action, whether your goal is learning, capital growth, or yield.</li>
      <li>Use measurable criteria and avoid relying only on social media sentiment.</li>
      <li>Review both upside potential and downside exposure before committing capital.</li>
    </ul>
    <h2>How to apply this in your workflow</h2>
    <p>Start small, document your assumptions, and review outcomes weekly. A written process usually outperforms emotion-driven decisions over time, especially in volatile crypto markets.</p>
    <h3>Practical checklist</h3>
    <ul>
      <li>Confirm how this idea fits your risk profile.</li>
      <li>Set invalidation rules before entering a position.</li>
      <li>Track results in a simple journal to improve execution quality.</li>
    </ul>
    <h2>Final takeaway</h2>
    <p>In ${categoryName.toLowerCase()}, consistency beats intensity. Keep your process simple, review data frequently, and make incremental improvements as you gain experience.</p>
  `;
}

function buildKeywordCluster(seed: PostSeed): string[] {
  return Array.from(new Set([...seed.tags, ...keywordClustersByCategory[seed.categorySlug]])).slice(0, 10);
}

function buildFaq(seed: PostSeed, categoryName: string) {
  return [
    {
      question: `What is the main takeaway from "${seed.title}"?`,
      answer: `The core takeaway is ${seed.focus}. Use the framework in this guide to make decisions with clearer risk controls and stronger consistency.`,
    },
    {
      question: `Is this ${categoryName.toLowerCase()} strategy suitable for beginners?`,
      answer: 'Yes. Beginners can apply this approach by starting with small allocations, documenting each action, and reviewing outcomes before scaling up.',
    },
    {
      question: 'How often should I review and update this approach?',
      answer: 'Review weekly or after major market moves. Keep what works, remove what adds noise, and update rules when your risk profile or goals change.',
    },
  ];
}

export const posts: BlogPost[] = postSeeds.map((seed) => {
  const category = categoryBySlug[seed.categorySlug];
  const slug = slugify(seed.title);

  return {
    slug,
    title: seed.title,
    excerpt: seed.excerpt,
    content: buildContent(seed, category.name),
    category: category.name,
    categorySlug: seed.categorySlug,
    tags: seed.tags,
    author,
    date: seed.date,
    readTime: seed.readTime,
    thumbnail: category.thumbnail,
    metaTitle: `${seed.title} | ChainPulse`,
    metaDescription: createMetaDescription(seed.excerpt),
    keywordCluster: buildKeywordCluster(seed),
    faq: buildFaq(seed, category.name),
  };
});
