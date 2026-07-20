import { TrendingDown } from "lucide-react";

function TopLosers() {
  const losers = [
    {
      symbol: "META",
      company: "Meta",
      price: "$505.20",
      change: "-2.10%",
    },
    {
      symbol: "NFLX",
      company: "Netflix",
      price: "$672.40",
      change: "-3.40%",
    },
    {
      symbol: "AMD",
      company: "AMD",
      price: "$164.15",
      change: "-1.80%",
    },
    {
      symbol: "INTC",
      company: "Intel",
      price: "$31.55",
      change: "-2.60%",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl shadow-xl p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">

        <div className="flex items-center gap-3">

          <div className="h-11 w-11 rounded-2xl bg-gradient-to-r from-red-500 to-rose-500 flex items-center justify-center">
            <TrendingDown className="text-white" size={22} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              Top Losers
            </h2>

            <p className="text-slate-400 text-sm">
              Biggest declines today
            </p>
          </div>

        </div>

      </div>

      {/* List */}
      <div className="space-y-4">

        {losers.map((stock) => (

          <div
            key={stock.symbol}
            className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 hover:border-red-500 transition-all duration-300 hover:-translate-y-1"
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

                <p className="text-white font-semibold">
                  {stock.price}
                </p>

                <div className="flex items-center justify-end gap-1 mt-1 text-red-400 font-bold">

                  <TrendingDown size={16} />

                  {stock.change}

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default TopLosers;