import { BarChart3, TrendingUp, TrendingDown } from "lucide-react";

function MarketOverview() {
  const stocks = [
    {
      name: "Apple",
      symbol: "AAPL",
      price: "$194.52",
      change: "+2.15%",
    },
    {
      name: "Tesla",
      symbol: "TSLA",
      price: "$265.10",
      change: "-1.05%",
    },
    {
      name: "Microsoft",
      symbol: "MSFT",
      price: "$438.75",
      change: "+1.24%",
    },
    {
      name: "NVIDIA",
      symbol: "NVDA",
      price: "$130.45",
      change: "+4.30%",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl shadow-xl p-6">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">

        <div className="h-11 w-11 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
          <BarChart3 className="text-white" size={22} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            Market Overview
          </h2>

          <p className="text-slate-400 text-sm">
            Today's Market Performance
          </p>
        </div>

      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">

        <table className="w-full">

          <thead>
            <tr className="border-b border-slate-800 text-slate-400 text-left">

              <th className="py-4">Company</th>
              <th>Symbol</th>
              <th>Price</th>
              <th className="text-right">Change</th>

            </tr>
          </thead>

          <tbody>

            {stocks.map((stock) => {

              const positive = stock.change.startsWith("+");

              return (

                <tr
                  key={stock.symbol}
                  className="border-b border-slate-800 hover:bg-slate-800/40 transition"
                >

                  <td className="py-5">

                    <div className="font-semibold text-white">
                      {stock.name}
                    </div>

                  </td>

                  <td className="text-slate-400">
                    {stock.symbol}
                  </td>

                  <td className="font-bold text-white">
                    {stock.price}
                  </td>

                  <td className="text-right">

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold ${
                        positive
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {positive ? (
                        <TrendingUp size={15} />
                      ) : (
                        <TrendingDown size={15} />
                      )}

                      {stock.change}
                    </span>

                  </td>

                </tr>

              );
            })}

          </tbody>

        </table>

      </div>

      {/* Mobile Cards */}
      <div className="space-y-4 md:hidden">

        {stocks.map((stock) => {

          const positive = stock.change.startsWith("+");

          return (

            <div
              key={stock.symbol}
              className="rounded-2xl border border-slate-800 bg-slate-950 p-4"
            >

              <div className="flex justify-between items-center">

                <div>

                  <h3 className="text-white font-bold">
                    {stock.name}
                  </h3>

                  <p className="text-slate-400 text-sm">
                    {stock.symbol}
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-white font-semibold">
                    {stock.price}
                  </p>

                  <span
                    className={`inline-flex items-center gap-1 mt-2 rounded-full px-3 py-1 text-xs font-semibold ${
                      positive
                        ? "bg-green-500/20 text-green-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {positive ? (
                      <TrendingUp size={14} />
                    ) : (
                      <TrendingDown size={14} />
                    )}

                    {stock.change}
                  </span>

                </div>

              </div>

            </div>

          );
        })}

      </div>

    </div>
  );
}

export default MarketOverview;