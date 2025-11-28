import { useEffect, useState } from "react";
import { Tooltip as ReactTooltip } from "react-tooltip";
import 'react-tooltip/dist/react-tooltip.css';

const Pricing = () => {
  const [cryptoData, setCryptoData] = useState([]);
  const [coin1, setCoin1] = useState("");
  const [coin2, setCoin2] = useState("");
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch coins from CoinGecko
  const fetchCryptoData = async () => {
    setLoading(true);
    const startTime = Date.now(); // Track start time
    try {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false"
      );
      const data = await res.json();
      setCryptoData(data);
    } catch (err) {
      console.error("Error fetching coins:", err);
    }

    // Ensure loader shows at least 2 seconds
    const elapsed = Date.now() - startTime;
    const remaining = 2000 - elapsed;
    setTimeout(() => setLoading(false), remaining > 0 ? remaining : 0);
  };

  useEffect(() => {
    fetchCryptoData();
  }, []);

  const handleCompare = () => {
    const first = cryptoData.find((c) => c.id === coin1);
    const second = cryptoData.find((c) => c.id === coin2);
    if (first && second) setComparison({ first, second });
  };

  const getPercentageDiff = (val1, val2) => {
    if (val2 === 0) return "N/A";
    return (((val1 - val2) / val2) * 100).toFixed(2) + "%";
  };

  return (
    <div className="min-h-screen px-2 py-26 text-white font-SansHeadline max-w-6xl mx-auto">
      <h1 className="md:text-6xl text-4xl font-bold mb-6 text-center">Pricing & Coin Comparison</h1>

      {/* Comparison Section */}
      <div className="bg-white/10 p-6 rounded-xl mb-10">
        <h2 className="text-2xl font-semibold mb-4">Compare Two Cryptocurrencies</h2>
        <div className="flex flex-col sm:flex-row gap-4 items-center mb-4">
          <select
            className="px-4 py-2 rounded bg-gray-700 text-white w-full sm:w-1/2"
            value={coin1}
            onChange={(e) => setCoin1(e.target.value)}
          >
            <option value="">Select First Coin</option>
            {cryptoData.map((coin) => (
              <option key={coin.id} value={coin.id}>
                {coin.name} ({coin.symbol.toUpperCase()})
              </option>
            ))}
          </select>

          <select
            className="px-4 py-2 rounded bg-gray-700 text-white w-full sm:w-1/2"
            value={coin2}
            onChange={(e) => setCoin2(e.target.value)}
          >
            <option value="">Select Second Coin</option>
            {cryptoData.map((coin) => (
              <option key={coin.id} value={coin.id}>
                {coin.name} ({coin.symbol.toUpperCase()})
              </option>
            ))}
          </select>
        </div>

        <button
          className="px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded transition font-semibold"
          onClick={handleCompare}
          disabled={!coin1 || !coin2}
        >
          Compare
        </button>
      </div>

      {/* Loader */}
      {loading && (
        <div className="text-center py-10">
          <div className="inline-block w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-2">Loading coins...</p>
        </div>
      )}

      {/* Comparison Result */}
      {comparison && !loading && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/10">
                <th className="px-4 py-2">Stat</th>
                <th className="px-4 py-2">Coin 1</th>
                <th className="px-4 py-2">Coin 2</th>
                <th className="px-4 py-2">Difference</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: "Name", key: "name" },
                { label: "Price (USD)", key: "current_price" },
                { label: "Market Cap", key: "market_cap" },
                { label: "24h Change (%)", key: "price_change_percentage_24h" },
                { label: "All-time High", key: "ath" },
                { label: "All-time Low", key: "atl" },
              ].map((stat) => (
                <tr key={stat.key} className="border-b border-white/20">
                  <td className="px-4 py-2">{stat.label}</td>

                  {/* Coin 1 */}
                  <td className="px-4 py-2">
                    {stat.key === "name" ? (
                      <div className="flex items-center gap-2">
                        <img
                          src={comparison.first.image || comparison.first.icon}
                          alt={comparison.first.name}
                          className="w-6 h-6"
                        />
                        <span>{comparison.first.name}</span>
                      </div>
                    ) : stat.key === "price_change_percentage_24h" ? (
                      <span className={comparison.first[stat.key] >= 0 ? "text-green-400" : "text-red-400"}>
                        {comparison.first[stat.key]?.toFixed(2)}%
                      </span>
                    ) : (
                      "$" + comparison.first[stat.key]?.toLocaleString()
                    )}
                  </td>

                  {/* Coin 2 */}
                  <td className="px-4 py-2">
                    {stat.key === "name" ? (
                      <div className="flex items-center gap-2">
                        <img
                          src={comparison.second.image || comparison.second.icon}
                          alt={comparison.second.name}
                          className="w-6 h-6"
                        />
                        <span>{comparison.second.name}</span>
                      </div>
                    ) : stat.key === "price_change_percentage_24h" ? (
                      <span className={comparison.second[stat.key] >= 0 ? "text-green-400" : "text-red-400"}>
                        {comparison.second[stat.key]?.toFixed(2)}%
                      </span>
                    ) : (
                      "$" + comparison.second[stat.key]?.toLocaleString()
                    )}
                  </td>

                  <td className="px-4 py-2">
                    {stat.key !== "name" ? getPercentageDiff(comparison.first[stat.key], comparison.second[stat.key]) : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ReactTooltip effect="solid" />
    </div>
  );
};

export default Pricing;
