import { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const CoinDetail = () => {
  const { coinId } = useParams();
  const location = useLocation();

  const [coin, setCoin] = useState(location.state?.coin || null);
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(!coin);

  // Fetch coin details if not passed via state
  useEffect(() => {
    const fetchCoin = async () => {
      if (coin) return;
      setLoading(true);
      try {
        const url = "https://openapiv1.coinstats.app/coins?limit=100";
        const options = { method: "GET", headers: { "X-API-KEY": "fzdfyZPWcVspvZmcw49CufNGDAGhTwv6cq5pvjlslzc=" } };
        const res = await fetch(url, options);
        const data = await res.json();
        const foundCoin = (data.coins || data.result || []).find(c => c.id === coinId);
        setCoin(foundCoin || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCoin();
  }, [coin, coinId]);

  // Fetch historical price chart
  useEffect(() => {
    const fetchChart = async () => {
      if (!coin) return;
      try {
        const res = await fetch(`https://api.coinstats.app/public/v1/charts?period=7d&coinId=${coinId}`);
        const data = await res.json();
        if (data.chart) {
          const labels = data.chart.map(c => new Date(c[0]).toLocaleDateString());
          const prices = data.chart.map(c => c[1]);
          setChartData({
            labels,
            datasets: [
              {
                label: `${coin.name} Price (USD)`,
                data: prices,
                borderColor: "rgb(59, 130, 246)",
                backgroundColor: "rgba(59, 130, 246, 0.2)",
                tension: 0.3,
              },
            ],
          });
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchChart();
  }, [coin, coinId]);

  if (loading) return <p className="text-white text-center mt-20">Loading...</p>;
  if (!coin) return <p className="text-white text-center mt-20">Coin not found</p>;

  return (
    <div className="text-white px-4 py-24 font-SansHeadline max-w-5xl mx-auto">
      {/* Back button */}
      <Link to="/" className="text-blue-400 hover:underline mb-4 inline-block">
        ← Back to Home
      </Link>

      {/* Coin Header */}
      <div className="flex items-center gap-4 mb-6">
        <img src={coin.icon} alt={coin.name} className="w-12 h-12" />
        <h1 className="text-4xl font-bold">
          {coin.name || "N/A"} ({coin.symbol || "N/A"})
        </h1>
      </div>

      {/* Price Chart */}
      {chartData ? (
        <div className="mb-10 bg-white/10 p-4 rounded-xl">
          <h2 className="text-xl font-bold mb-2">Price Chart (Last 7 Days)</h2>
          <Line data={chartData} />
        </div>
      ) : (
        <p className="mb-10 text-gray-300">Chart data not available</p>
      )}

      {/* Market Stats */}
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        <div className="bg-white/10 p-4 rounded-xl">
          <h3 className="font-semibold mb-2">Current Price</h3>
          <p className="text-lg">${coin.price ? coin.price.toLocaleString() : "N/A"}</p>
        </div>
        <div className="bg-white/10 p-4 rounded-xl">
          <h3 className="font-semibold mb-2">Market Cap</h3>
          <p className="text-lg">${coin.marketCap ? coin.marketCap.toLocaleString() : "N/A"}</p>
        </div>
        <div className="bg-white/10 p-4 rounded-xl">
          <h3 className="font-semibold mb-2">24h Volume</h3>
          <p className="text-lg">${coin.volume ? coin.volume.toLocaleString() : "N/A"}</p>
        </div>
        <div className="bg-white/10 p-4 rounded-xl">
          <h3 className="font-semibold mb-2">Rank</h3>
          <p className="text-lg">{coin.rank || "N/A"}</p>
        </div>
        <div className="bg-white/10 p-4 rounded-xl">
          <h3 className="font-semibold mb-2">Price Change 24h</h3>
          <p className={coin.priceChange1d >= 0 ? "text-green-400" : "text-red-400"}>
            {coin.priceChange1d !== undefined ? coin.priceChange1d + "%" : "N/A"}
          </p>
        </div>
        <div className="bg-white/10 p-4 rounded-xl">
          <h3 className="font-semibold mb-2">All-time High</h3>
          <p>${coin.allTimeHigh ? coin.allTimeHigh.toLocaleString() : "N/A"}</p>
        </div>
        <div className="bg-white/10 p-4 rounded-xl">
          <h3 className="font-semibold mb-2">All-time Low</h3>
          <p>${coin.allTimeLow ? coin.allTimeLow.toLocaleString() : "N/A"}</p>
        </div>
      </div>

      {/* Website & Social */}
      <div className="flex gap-4 mb-8 flex-wrap">
        {coin.websiteUrl && (
          <a
            href={coin.websiteUrl}
            target="_blank"
            className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Official Website
          </a>
        )}
        {coin.twitterUrl && (
          <a
            href={coin.twitterUrl}
            target="_blank"
            className="bg-blue-400 px-4 py-2 rounded hover:bg-blue-500 transition"
          >
            Twitter
          </a>
        )}
        {coin.redditUrl && (
          <a
            href={coin.redditUrl}
            target="_blank"
            className="bg-orange-500 px-4 py-2 rounded hover:bg-orange-600 transition"
          >
            Reddit
          </a>
        )}
      </div>

      {/* Description */}
      {coin.description ? (
        <div className="bg-white/10 p-4 rounded-xl">
          <h2 className="text-xl font-bold mb-2">About {coin.name}</h2>
          <p className="text-gray-300">{coin.description}</p>
        </div>
      ) : (
        <p className="text-gray-300">Description not available</p>
      )}
    </div>
  );
};

export default CoinDetail;
