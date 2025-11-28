import { Link } from "react-router-dom";

const staticBlogPosts = [
  {
    id: "top-5-cryptos-2025",
    title: "Top 5 Cryptos to Watch in 2025",
    date: "November 28, 2025",
    author: "IN_CRYPTO TEAM",
    summary: "As the crypto landscape evolves, some coins stand out for their fundamentals, innovation, and growth potential. We explore five coins that could make waves in 2025.",
    content: `2025 is shaping up to be an exciting year for cryptocurrencies. The top five coins we recommend watching include Bitcoin, Ethereum, Solana, Cardano, and Polygon. These coins have strong fundamentals, active development teams, and growing adoption. 

Bitcoin continues to dominate the market with its decentralized nature and institutional support. Ethereum’s transition to proof-of-stake brings energy efficiency and scalability improvements. Solana and Polygon are tackling high-speed transactions with low fees, and Cardano is making strides in smart contract deployment and real-world applications.

Investors should pay attention to market trends, adoption rates, and upcoming technology upgrades. Diversifying your crypto portfolio while researching each coin's use case is key to long-term growth.

Always remember: cryptocurrency markets are highly volatile. Never invest more than you can afford to lose.`
  },
  {
    id: "market-cap-stability",
    title: "How Market Cap Affects Crypto Stability",
    date: "November 20, 2025",
    author: "IN_CRYPTO TEAM",
    summary: "Market capitalization gives a quick snapshot of a coin's size and relative stability. Let's dig into what this metric really means — and what it doesn't.",
    content: `Market capitalization (market cap) is the total value of a cryptocurrency in circulation. It's calculated by multiplying the coin's current price by its circulating supply. 

Large-cap coins like Bitcoin and Ethereum tend to be more stable due to high liquidity and adoption. Mid-cap coins have higher growth potential but more volatility, while small-cap coins can have explosive growth — but also higher risk.

Understanding market cap helps investors gauge the relative size, stability, and risk of different coins. While price fluctuations attract traders, market cap gives a long-term perspective.

Always combine market cap analysis with other metrics like trading volume, technology, and community engagement for better investment decisions.`
  },
  {
    id: "understanding-defi",
    title: "Understanding DeFi and Its Impact on Finance",
    date: "November 18, 2025",
    author: "IN_CRYPTO TEAM",
    summary: "Decentralized Finance (DeFi) is transforming traditional banking. Learn what DeFi is, how it works, and why it's important for the future of finance.",
    content: `Decentralized Finance, or DeFi, is a blockchain-based ecosystem that provides financial services without intermediaries like banks. Users can lend, borrow, trade, and earn interest on crypto assets using smart contracts.

Key benefits of DeFi include transparency, global accessibility, and reduced fees. Popular DeFi platforms include Uniswap, Aave, and Compound. They allow peer-to-peer transactions and programmable finance solutions.

Risks exist, including smart contract vulnerabilities and market volatility. Understanding DeFi requires learning about liquidity pools, staking, yield farming, and governance tokens.

DeFi is reshaping the financial landscape by empowering individuals, enhancing financial inclusion, and introducing innovative financial products.`
  },
  {
    id: "crypto-tax-guide",
    title: "Crypto Tax Guide: What You Need to Know",
    date: "November 15, 2025",
    author: "IN_CRYPTO TEAM",
    summary: "Navigating crypto taxation can be confusing. Here’s a comprehensive guide to ensure you remain compliant and optimize your crypto taxes.",
    content: `Cryptocurrency taxation depends on your country’s regulations. Generally, profits from selling crypto or using it for purchases are taxable events.

Common crypto taxes include:
- Capital gains tax for profits from trading
- Income tax for mined or received crypto
- Reporting requirements for large transactions

Keeping detailed records of all trades, wallet transactions, and exchanges is essential. Using tools like CoinTracking or Koinly can simplify tracking.

Always consult a tax professional to ensure compliance with local laws. Proper tax management reduces legal risks and helps investors focus on growth.`
  },
  {
    id: "blockchain-technology",
    title: "Blockchain Technology: Beyond Cryptocurrency",
    date: "November 10, 2025",
    author: "IN_CRYPTO TEAM",
    summary: "Blockchain isn't just for crypto. Explore its applications in various industries and how it's revolutionizing digital trust and security.",
    content: `Blockchain is a decentralized ledger technology that enables secure, transparent, and immutable records. Beyond cryptocurrency, it has applications in supply chain management, healthcare, voting systems, and digital identity verification.

Benefits include:
- Transparency and auditability
- Security through cryptographic consensus
- Reduced reliance on central authorities

Businesses and governments are exploring blockchain for efficiency and reliability. With smart contracts, blockchain can automate processes, reduce fraud, and increase trust.

As adoption grows, understanding blockchain technology is essential for both investors and tech enthusiasts.`
  }
];

const Blog = () => {
  return (
    <div className="min-h-screen px-6 py-26 bg-gray-900 text-white font-SansHeadline max-w-5xl mx-auto">
      <h1 className="text-4xl md:text-6xl font-bold mb-14 text-center">Crypto Insights & Blog</h1>

      <section className="mb-16">
        <div className="grid gap-8">
          {staticBlogPosts.map((post) => (
            <div key={post.id} className="bg-white/10 p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-semibold mb-2">{post.title}</h3>
              <div className="text-gray-400 text-sm mb-4">
                {post.date} · by {post.author}
              </div>
              <p className="text-gray-200 mb-4">{post.summary}</p>
              <Link
                to={`/blog/${post.id}`}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded transition font-semibold"
              >
                Read More
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blog;
export { staticBlogPosts };
