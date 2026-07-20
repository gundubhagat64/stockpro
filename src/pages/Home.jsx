import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import {
  ArrowRight,
  TrendingUp,
  Wallet,
  BarChart3,
  Newspaper,
} from "lucide-react";

import Navbar from "../components/Navbar";

function Home() {
  const features = [
    {
      title: "Live Market",
      desc: "Track real-time stock prices with instant updates.",
      icon: <TrendingUp className="text-emerald-400" size={28} />,
    },
    {
      title: "Portfolio",
      desc: "Monitor investments and overall returns.",
      icon: <Wallet className="text-cyan-400" size={28} />,
    },
    {
      title: "Analytics",
      desc: "Visualize market trends with interactive charts.",
      icon: <BarChart3 className="text-blue-400" size={28} />,
    },
    {
      title: "News",
      desc: "Stay updated with the latest financial headlines.",
      icon: <Newspaper className="text-orange-400" size={28} />,
    },
  ];

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#020617] text-white">

        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 pt-24 pb-20">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
                Real-Time Stock Dashboard
              </span>

              <h1 className="mt-6 text-5xl md:text-6xl font-extrabold leading-tight">
                Invest Smarter.
                <br />
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Trade Faster.
                </span>
              </h1>

              <p className="mt-6 text-slate-400 text-lg leading-8">
                StockPro helps you track live prices, manage your portfolio,
                build watchlists and stay updated with financial news from one
                modern dashboard.
              </p>

              <div className="flex flex-wrap gap-4 mt-10">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 font-semibold hover:scale-105 transition"
                >
                  Get Started
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/live-market"
                  className="rounded-xl border border-slate-700 px-6 py-3 hover:bg-slate-800 transition"
                >
                  Live Market
                </Link>
              </div>
            </motion.div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl p-8 shadow-2xl">

                <div className="flex justify-between mb-8">
                  <h2 className="text-2xl font-bold">
                    Market Snapshot
                  </h2>

                  <span className="text-emerald-400">
                    LIVE
                  </span>
                </div>

                {[
                  ["AAPL", "$194.80", "+2.4%"],
                  ["TSLA", "$261.14", "+1.1%"],
                  ["MSFT", "$512.60", "+0.9%"],
                  ["NVDA", "$178.32", "+3.2%"],
                ].map((stock) => (
                  <div
                    key={stock[0]}
                    className="mb-4 flex justify-between rounded-2xl bg-slate-800 p-4"
                  >
                    <div>
                      <h3 className="font-bold">{stock[0]}</h3>
                      <p className="text-slate-400">{stock[1]}</p>
                    </div>

                    <span className="font-semibold text-emerald-400">
                      {stock[2]}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

        </section>

        {/* Stats */}
        <section className="max-w-7xl mx-auto px-6 pb-20">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              ["500+", "Users"],
              ["100+", "Stocks"],
              ["99.9%", "Uptime"],
              ["24/7", "Market Updates"],
            ].map((item) => (
              <div
                key={item[1]}
                className="rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center"
              >
                <h2 className="text-3xl font-bold text-emerald-400">
                  {item[0]}
                </h2>

                <p className="mt-2 text-slate-400">
                  {item[1]}
                </p>
              </div>
            ))}

          </div>

        </section>

        {/* Features */}
        <section className="max-w-7xl mx-auto px-6 pb-24">

          <h2 className="text-4xl font-bold text-center mb-14">
            Everything You Need
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-slate-800 bg-slate-900 p-8 hover:border-emerald-500 transition"
              >
                {feature.icon}

                <h3 className="mt-5 text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-slate-400">
                  {feature.desc}
                </p>
              </div>
            ))}

          </div>

        </section>

        {/* CTA */}
        <section className="max-w-6xl mx-auto px-6 pb-24">

          <div className="rounded-[32px] bg-gradient-to-r from-emerald-500 to-cyan-500 p-12 text-center">

            <h2 className="text-4xl font-bold">
              Start Your Investment Journey Today
            </h2>

            <p className="mt-4 text-white/90">
              Join StockPro and manage your investments with confidence.
            </p>

            <Link
              to="/register"
              className="inline-flex mt-8 rounded-xl bg-white px-8 py-3 font-semibold text-slate-900 hover:scale-105 transition"
            >
              Create Free Account
            </Link>

          </div>

        </section>

      </div>
    </>
  );
}

export default Home;