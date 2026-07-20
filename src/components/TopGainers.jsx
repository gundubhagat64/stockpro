import { TrendingUp } from "lucide-react";

function TopGainers() {
  const gainers = [
    {
      symbol: "AAPL",
      company: "Apple",
      price: "$194.52",
      change: "+3.20%",
    },
    {
      symbol: "NVDA",
      company: "NVIDIA",
      price: "$130.45",
      change: "+5.10%",
    },
    {
      symbol: "MSFT",
      company: "Microsoft",
      price: "$438.75",
      change: "+1.90%",
    },
    {
      symbol: "TSLA",
      company: "Tesla",
      price: "$265.10",
      change: "+2.80%",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl shadow-xl p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">

        <div className="flex items-center gap-3">

          <div className="h-11 w-11 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">

            <TrendingUp className="text-white" size={22} />

          </div>

          <div>

            <h2 className="text-xl font-bold text-white">
              Top Gainers
            </h2>

            <p className="text-slate-400 text-sm">
              Best performing stocks today
            </p>

          </div>

        </div>

      </div>

      {/* List */}
      <div className="space-y-4">

        {gainers.map((stock) => (

          <div
            key={stock.symbol}
            className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 hover:border-green-500 transition-all duration-300 hover:-translate-y-1"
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

                <div className="flex items-center justify-end gap-1 mt-1 text-green-400 font-bold">

                  <TrendingUp size={16} />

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

export default TopGainers;