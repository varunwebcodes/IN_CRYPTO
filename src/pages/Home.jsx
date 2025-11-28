import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [cryptoData, setCryptoData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const cryptoCurrency = async () => {
    setLoading(true);
    const url = "https://openapiv1.coinstats.app/coins?limit=50";
    const options = {
      method: "GET",
      headers: {
        "X-API-KEY": "fzdfyZPWcVspvZmcw49CufNGDAGhTwv6cq5pvjlslzc="
      }
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      setCryptoData(data?.coins || data?.result || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cryptoCurrency();
  }, []);

  const handleInput = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div className="font-SansHeadline flex flex-col items-center justify-center text-center min-h-screen px-4 pt-20 text-white">
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-3 leading-tight">
        Largest <br /> Crypto Market Place
      </h1>

      <p className="text-sm sm:text-lg text-gray-300 mb-6">
        Compare prices, track coins, and stay updated with the market.
      </p>

      {/* Search */}
      <div className="flex items-center w-full max-w-lg bg-white/10 border border-white/20 rounded-full overflow-hidden mb-6">
        <input
          onChange={handleInput}
          type="text"
          placeholder="Search cryptocurrencies..."
          className="w-full px-4 py-3 bg-transparent outline-none text-white"
        />
        <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 transition text-white font-semibold">
          Search
        </button>
      </div>

      {/* Table */}
      <div className="w-full pt-8 max-w-5xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 items-center px-2 py-3 bg-gray-50 dark:bg-slate-900 rounded-t-md border-b">
          <div className="text-xs font-semibold text-gray-500">#</div>
          <div className="text-xs font-semibold text-gray-500">Coins</div>
          <div className="text-xs font-semibold text-gray-500">Price</div>
          <div className="text-xs font-semibold text-gray-500 hidden sm:block">24H</div>
          <div className="text-xs font-semibold text-gray-500 text-right hidden sm:block">M. Cap</div>
        </div>

        {/* Rows */}
        <div className="divide-y bg-white/5 rounded-b-md">
          {loading ? (
            <div className="col-span-5 px-4 py-10 text-center">
              <div className="inline-block w-10 h-10 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
            </div>
          ) : (
            cryptoData
              .filter((coin) =>
                coin.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((coin, index) => (
                <Link
                  to={`/coin/${coin.id}`}
                  state={{ coin }}
                  key={coin.id}
                  className="grid grid-cols-3 sm:grid-cols-5 gap-2 items-center px-2 py-3 hover:bg-white/10 transition rounded cursor-pointer"
                >
                  <div className="text-xs text-gray-300">{index + 1}</div>

                  <div className="flex items-center gap-2 text-xs">
                    <img src={coin.icon} alt={coin.name} className="w-6 h-6" />
                    <span>{coin.name}</span>
                  </div>

                  <div className="text-xs">
                    ${coin.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </div>

                  <div
                    className={`text-xs hidden sm:block ${
                      coin.priceChange1d >= 0 ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {coin.priceChange1d}%
                  </div>

                  <div className="text-xs text-right hidden sm:block">
                    ${coin.marketCap.toLocaleString()}
                  </div>
                </Link>
              ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
