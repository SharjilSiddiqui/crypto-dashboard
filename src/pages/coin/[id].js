import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import ThemeToggle from "../components/ThemeToggle";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export async function getServerSideProps({ params }) {
  try {
    const [coinRes, historyRes] = await Promise.all([
      fetch(`https://api.coingecko.com/api/v3/coins/${params.id}`),
      fetch(
        `https://api.coingecko.com/api/v3/coins/${params.id}/market_chart?vs_currency=usd&days=7`
      ),
    ]);

    const [coin, history] = await Promise.all([coinRes.json(), historyRes.json()]);

    return {
      props: {
        coin: coin || null,
        history: history || { prices: [] }, // fallback
      },
    };
  } catch (error) {
    console.error("Error fetching coin data:", error);
    return {
      props: {
        coin: null,
        history: { prices: [] },
      },
    };
  }
}

export default function CoinPage({ coin, history }) {
  if (!coin) return <p className="text-white p-6">Coin not found.</p>;

  const prices = history?.prices || [];

  const data = {
    labels: prices.map((p) =>
      new Date(p[0]).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    ),
    datasets: [
      {
        label: "Price (USD)",
        data: prices.map((p) => p[1]),
        borderColor: "rgb(75, 192, 192)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6">

      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-2xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
          <img src={coin.image.large} alt={coin.name} className="w-20 h-20" />
          <div className="text-center sm:text-left">
            <h1 className="text-2xl font-bold">{coin.name}</h1>
            <p className="text-gray-600 dark:text-gray-300">
              Rank: {coin.market_cap_rank}
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              Price: ${coin.market_data.current_price.usd.toLocaleString()}
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              Market Cap: ${coin.market_data.market_cap.usd.toLocaleString()}
            </p>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-2">Price (Last 7 Days)</h2>

        {prices.length > 0 ? (
          <Line
            data={data}
            options={{
              responsive: true,
              plugins: {
                legend: { display: true, position: "top" },
                tooltip: { mode: "index", intersect: false },
              },
              scales: {
                x: { display: true },
                y: { display: true },
              },
            }}
          />
        ) : (
          <p>No price history available.</p>
        )}
      </div>
    </div>
  );
}
