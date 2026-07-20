import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

import { getQuote } from "../api/stockApi";
import { buyStock } from "../api/portfolioApi";
import BuySellModal from "./BuySellModal";

const stocks = [
  { name: "Apple", symbol: "AAPL" },
  { name: "Microsoft", symbol: "MSFT" },
  { name: "Tesla", symbol: "TSLA" },
  { name: "Amazon", symbol: "AMZN" },
  { name: "Google", symbol: "GOOGL" },
];

function LiveMarket() {
  const [market, setMarket] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);

  const loadMarket = async () => {
    try {
      const data = await Promise.all(
        stocks.map(async (stock) => {
          const quote = await getQuote(stock.symbol);

          return {
            ...stock,
            price: quote?.c || 0,
            change: quote?.d || 0,
            percent: quote?.dp || 0,
          };
        })
      );

      setMarket(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadMarket();

    const interval = setInterval(loadMarket, 15000);

    return () => clearInterval(interval);
  }, []);

  const handleBuy = async (quantity) => {
    try {
      await buyStock(selectedStock, quantity);

      alert("Stock purchased successfully!");

      setSelectedStock(null);
    } catch (err) {
      console.error(err);
      alert("Failed to buy stock");
    }
  };

  return (
    <>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl shadow-xl p-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">

          <div className="flex items-center gap-3">

            <div className="h-11 w-11 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center">
              <Activity className="text-white" size={22} />
            </div>

            <div>

              <h2 className="text-2xl font-bold text-white">
                Live Market
              </h2>

              <p className="text-slate-400 text-sm">
                Updates every 15 seconds
              </p>

            </div>

          </div>

          <span className="hidden md:block rounded-full bg-green-500/20 px-4 py-2 text-sm font-semibold text-green-400">
            ● LIVE
          </span>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {market.map((stock) => {

            const positive = stock.change >= 0;

            return (

              <div
                key={stock.symbol}
                className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5 transition-all duration-300 hover:border-emerald-500 hover:-translate-y-1"
              >

                <div className="flex items-center justify-between">

                  <div>

                    <h3 className="text-xl font-bold text-white">
                      {stock.symbol}
                    </h3>

                    <p className="text-slate-400 text-sm">
                      {stock.name}
                    </p>

                  </div>

                  <div
                    className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                      positive
                        ? "bg-green-500/20"
                        : "bg-red-500/20"
                    }`}
                  >
                    {positive ? (
                      <TrendingUp
                        className="text-green-400"
                        size={20}
                      />
                    ) : (
                      <TrendingDown
                        className="text-red-400"
                        size={20}
                      />
                    )}
                  </div>

                </div>

                <div className="mt-6">

                  <h2 className="text-3xl font-bold text-white">
                    ${stock.price.toFixed(2)}
                  </h2>

                  <p
                    className={`mt-2 font-semibold ${
                      positive
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {positive ? "+" : ""}
                    {stock.change.toFixed(2)}
                    ({stock.percent.toFixed(2)}%)
                  </p>

                </div>

                <button
                  onClick={() => setSelectedStock(stock)}
                  className="mt-6 w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 py-3 font-semibold text-white transition hover:scale-[1.02]"
                >
                  Buy Stock
                </button>

              </div>

            );
          })}

        </div>

      </div>

      <BuySellModal
        stock={selectedStock}
        onClose={() => setSelectedStock(null)}
        onBuy={handleBuy}
      />
    </>
  );
}

export default LiveMarket;