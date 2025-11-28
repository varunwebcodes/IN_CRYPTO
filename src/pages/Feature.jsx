import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const FeaturePage = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true); // <-- loader state

  const fetchCoins = async () => {
    setLoading(true); // start loader
    const url = "https://openapiv1.coinstats.app/coins?limit=36";
    const options = {
      method: "GET",
      headers: {
        "X-API-KEY": "fzdfyZPWcVspvZmcw49CufNGDAGhTwv6cq5pvjlslzc="
      }
    };

    try {
      const res = await fetch(url, options);
      const data = await res.json();
      setCoins(data?.coins || data?.result || []); 
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false); // stop loader
    }
  };

  useEffect(() => {
    fetchCoins();
  }, []);

  // Sorting
  const topGainers = [...coins].sort((a, b) => b.priceChange1d - a.priceChange1d).slice(0, 12);
  const topLosers = [...coins].sort((a, b) => a.priceChange1d - b.priceChange1d).slice(0, 12);
  const trending = [...coins].sort((a, b) => b.volume - a.volume).slice(0, 12);

  return (
    <div className="text-white px-4 py-20 font-SansHeadline max-w-6xl mx-auto">
      <h1 className="md:text-6xl text-4xl font-bold mb-8 text-center">Crypto Market Features</h1>

      {loading ? (
        // Loader animation
        <div className="flex justify-center items-center h-64">
          <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          {/* Overview Cards */}
          <div className="grid sm:grid-cols-3 gap-6 mb-10">
            <div className="bg-white/10 px-2 py-6 rounded-xl backdrop-blur">
              <h3 className="text-lg font-semibold">Total Market Cap (Top 36)</h3>
              <p className="lg:text-2xl md:text-sm font-bold mt-3">
                ${coins.reduce((acc, c) => acc + (c.marketCap || 0), 0).toLocaleString()}
              </p>
            </div>

            <div className="bg-white/10 px-2 py-6 rounded-xl backdrop-blur">
              <h3 className="text-lg font-semibold">Total Volume (Top 36)</h3>
              <p className="lg:text-2xl md:text-sm font-bold mt-3">
                ${coins.reduce((acc, c) => acc + (c.volume || 0), 0).toLocaleString()}
              </p>
            </div>

            <div className="bg-white/10 px-2 py-6 rounded-xl backdrop-blur">
              <h3 className="text-lg font-semibold">Coins Supported</h3>
              <p className="lg:text-2xl md:text-sm font-bold mt-3">{coins.length}</p>
            </div>
          </div>

          {/* Top Gainers */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">Top Gainers (24h)</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {topGainers.map((coin) => (
                <Link
                  to={`/coin/${coin.id}`}
                  key={coin.id}
                  state={{ coin }}
                  className="bg-white/10 p-4 rounded-xl hover:bg-white/20 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img src={coin.icon} className="w-8 h-8" />
                    <h3 className="text-lg font-semibold">{coin.name}</h3>
                  </div>

                  <p className="mt-3 text-green-400 font-semibold">
                    {coin.priceChange1d}% ↑
                  </p>
                  <p className="text-sm">Price: ${coin.price.toFixed(2)}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Top Losers */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">Top Losers (24h)</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {topLosers.map((coin) => (
                <Link
                  to={`/coin/${coin.id}`}
                  state={{ coin }}
                  key={coin.id}
                  className="bg-white/10 p-4 rounded-xl hover:bg-white/20 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img src={coin.icon} className="w-8 h-8" />
                    <h3 className="text-lg font-semibold">{coin.name}</h3>
                  </div>

                  <p className="mt-3 text-red-400 font-semibold">
                    {coin.priceChange1d}% ↓
                  </p>
                  <p className="text-sm">Price: ${coin.price.toFixed(2)}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Trending Section */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">Trending (High Volume)</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {trending.map((coin) => (
                <Link
                  to={`/coin/${coin.id}`}
                  state={{ coin }}
                  key={coin.id}
                  className="bg-white/10 p-4 rounded-xl hover:bg-white/20 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img src={coin.icon} className="w-8 h-8" />
                    <h3 className="text-lg font-semibold">{coin.name}</h3>
                  </div>

                  <p className="mt-3 text-gray-300">
                    Volume: ${coin.volume.toLocaleString()}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default FeaturePage;
