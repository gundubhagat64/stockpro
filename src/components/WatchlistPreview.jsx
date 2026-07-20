import {
  Star,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

function WatchlistPreview() {
  const stocks = [
    {
      symbol: "AAPL",
      company: "Apple",
      price: "$194.52",
      change: "+2.15%",
    },
    {
      symbol: "TSLA",
      company: "Tesla",
      price: "$265.10",
      change: "-1.05%",
    },
    {
      symbol: "NVDA",
      company: "NVIDIA",
      price: "$130.45",
      change: "+4.30%",
    },
    {
      symbol: "MSFT",
      company: "Microsoft",
      price: "$438.75",
      change: "+1.24%",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl shadow-xl p-6 h-full">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">

        <div className="flex items-center gap-3">

          <div className="h-11 w-11 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">

            <Star className="text-white" size={20} />

          </div>

          <div>

            <h2 className="text-xl font-bold text-white">
              Watchlist
            </h2>

            <p className="text-slate-400 text-sm">
              Your favourite stocks
            </p>

          </div>

        </div>

        <span className="text-emerald-400 text-sm font-semibold">
          {stocks.length} Stocks
        </span>

      </div>

      {/* Stock List */}
      <div className="space-y-4">

        {stocks.map((stock) => {
          const isPositive = stock.change.startsWith("+");

          return (
            <div
              key={stock.symbol}
              className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition-all duration-300 hover:border-emerald-500 hover:-translate-y-1"
            >

              <div className="flex items-center justify-between">

                <div>

                  <h3 className="text-lg font-bold text-white">
                    {stock.symbol}
                  </h3>

                  <p className="text-sm text-slate-400">
                    {stock.company}
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-lg font-bold text-white">
                    {stock.price}
                  </p>

                  <div
                    className={`flex items-center justify-end gap-1 mt-1 font-semibold ${
                      isPositive
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {isPositive ? (
                      <TrendingUp size={16} />
                    ) : (
                      <TrendingDown size={16} />
                    )}

                    <span>{stock.change}</span>

                  </div>

                </div>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default WatchlistPreview;