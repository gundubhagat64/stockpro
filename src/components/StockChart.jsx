import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";
import { TrendingUp } from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function StockChart() {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Portfolio Value",
        data: [120000, 122000, 121500, 125000, 128000, 127000, 130000],
        borderColor: "#10B981",
        backgroundColor: "rgba(16,185,129,0.15)",
        fill: true,
        tension: 0.45,
        borderWidth: 3,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: "#10B981",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    interaction: {
      mode: "index",
      intersect: false,
    },

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        backgroundColor: "#0f172a",
        titleColor: "#fff",
        bodyColor: "#fff",
        borderColor: "#10B981",
        borderWidth: 1,
      },
    },

    scales: {
      x: {
        ticks: {
          color: "#94A3B8",
        },
        grid: {
          color: "rgba(148,163,184,0.08)",
        },
      },

      y: {
        ticks: {
          color: "#94A3B8",
        },
        grid: {
          color: "rgba(148,163,184,0.08)",
        },
      },
    },
  };

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl shadow-xl p-6 h-[470px]">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div className="flex items-center gap-3">

          <div className="h-12 w-12 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center">

            <TrendingUp className="text-white" size={24} />

          </div>

          <div>

            <h2 className="text-2xl font-bold text-white">
              Portfolio Performance
            </h2>

            <p className="text-slate-400 text-sm">
              Last 7 Days Performance
            </p>

          </div>

        </div>

        {/* Time Buttons */}
        <div className="flex flex-wrap gap-2">

          <button className="px-4 py-2 rounded-xl bg-emerald-500 text-white font-medium">
            1W
          </button>

          <button className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition">
            1M
          </button>

          <button className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition">
            3M
          </button>

          <button className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition">
            1Y
          </button>

        </div>

      </div>

      {/* Chart */}
      <div className="h-[330px]">
        <Line data={data} options={options} />
      </div>

    </div>
  );
}

export default StockChart;