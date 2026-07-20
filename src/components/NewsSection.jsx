import { Newspaper, Clock, ArrowUpRight } from "lucide-react";

function NewsSection() {
  const news = [
    {
      title: "Apple stock rises after strong quarterly earnings",
      source: "CNBC",
      time: "2 hours ago",
    },
    {
      title: "Tesla announces new AI-powered vehicle features",
      source: "Reuters",
      time: "4 hours ago",
    },
    {
      title: "NVIDIA becomes world's most valuable company",
      source: "Bloomberg",
      time: "6 hours ago",
    },
    {
      title: "Microsoft expands AI investments globally",
      source: "Forbes",
      time: "8 hours ago",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl shadow-xl p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">

        <div className="flex items-center gap-3">

          <div className="h-11 w-11 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
            <Newspaper className="text-white" size={22} />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              Latest Market News
            </h2>

            <p className="text-slate-400 text-sm">
              Stay updated with financial markets
            </p>
          </div>

        </div>

        <button className="hidden md:flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition">
          View All
          <ArrowUpRight size={18} />
        </button>

      </div>

      {/* News Cards */}
      <div className="space-y-5">

        {news.map((item, index) => (

          <div
            key={index}
            className="group rounded-2xl border border-slate-800 bg-slate-950/70 p-5 hover:border-cyan-500 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >

            <div className="flex items-start justify-between gap-4">

              <div className="flex-1">

                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition">
                  {item.title}
                </h3>

                <div className="flex flex-wrap items-center gap-4 mt-4">

                  <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-400">
                    {item.source}
                  </span>

                  <span className="flex items-center gap-1 text-sm text-slate-400">
                    <Clock size={14} />
                    {item.time}
                  </span>

                </div>

              </div>

              <ArrowUpRight
                size={20}
                className="text-slate-500 group-hover:text-cyan-400 transition"
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default NewsSection;