import { useState, useEffect } from "react";
import Link from "next/link";
import ThemeToggle from "./components/ThemeToggle";
import WalletConnect from "./components/WalletConnect";
import { motion } from "framer-motion";

export default function Home() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCoins() {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
        );
        const data = await res.json();
        setCoins(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching coins:", error);
        setCoins([]);
      } finally {
        setLoading(false);
      }
    }
    fetchCoins();
  }, []);

  useEffect(() => {
    async function fetchCoins() {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
        );
        const data = await res.json();
        console.log("Fetched coins:", data);
        setCoins(Array.isArray(data) ? data : []); // ensure coins is always an array
      } catch (error) {
        console.error("Error fetching coins:", error);
        setCoins([]); // fallback to empty array
      }
    }
    fetchCoins();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6">
      {/* Top bar with title, theme toggle, and wallet connect */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Crypto Dashboard</h1>
        <div className="flex gap-4">
          <WalletConnect />
        </div>
      </div>

      {/* Coins grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading ? (
          <p className="text-center col-span-full text-gray-700 dark:text-gray-200">
            Loading coins...
          </p>
        ) : (
          Array.isArray(coins) &&
          coins.map((coin) => (
            <Link key={coin.id} href={`/coin/${coin.id}`}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow cursor-pointer flex flex-col items-center"
              >
                <img
                  src={coin.image}
                  alt={coin.name}
                  className="w-12 h-12 mb-2"
                />
                <h2 className="text-lg font-semibold">{coin.name}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  ${coin.current_price.toLocaleString()}
                </p>
              </motion.div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
