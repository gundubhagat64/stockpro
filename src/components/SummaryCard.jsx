import { TrendingUp } from "lucide-react";

function SummaryCard({
  title,
  value,
  valueColor = "text-white",
  icon = <TrendingUp size={22} />,
}) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500 hover:shadow-emerald-500/20">

      {/* Gradient Line */}
      <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500" />

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm font-medium text-slate-400">
            {title}
          </p>

          <h2
            className={`mt-4 text-3xl md:text-4xl font-bold break-words ${valueColor}`}
          >
            {value}
          </h2>
        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>

      </div>

    </div>
  );
}

export default SummaryCard;