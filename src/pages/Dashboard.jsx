import DashboardLayout from "../components/DashboardLayout";
import SummaryCard from "../components/SummaryCard";
import StockChart from "../components/StockChart";
import WatchlistPreview from "../components/WatchlistPreview";
import TopGainers from "../components/TopGainers";
import TopLosers from "../components/TopLosers";
import MarketOverview from "../components/MarketOverview";
import NewsSection from "../components/NewsSection";
import LivePrice from "../components/LivePrice";
import LiveMarket from "../components/LiveMarket";

import { useEffect, useState } from "react";
import { getPortfolio } from "../api/portfolioApi";
import { getQuote } from "../api/stockApi";

import {
  Wallet,
  TrendingUp,
  IndianRupee,
  Briefcase,
} from "lucide-react";

function Dashboard() {
  const [summary, setSummary] = useState({
    investment: 0,
    current: 0,
    profit: 0,
    holdings: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const portfolio = await getPortfolio();

      const updated = await Promise.all(
        portfolio.map(async (stock) => {
          const quote = await getQuote(stock.symbol);

          return {
            ...stock,
            current_price: quote?.c || stock.current_price,
          };
        })
      );

      const investment = updated.reduce(
        (sum, stock) => sum + stock.buy_price * stock.quantity,
        0
      );

      const current = updated.reduce(
        (sum, stock) => sum + stock.current_price * stock.quantity,
        0
      );

      setSummary({
        investment,
        current,
        profit: current - investment,
        holdings: updated.length,
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <DashboardLayout>

      {/* Hero Section */}
      <div className="mb-10 rounded-3xl bg-gradient-to-r from-emerald-600 via-cyan-600 to-blue-700 p-6 md:p-10 shadow-2xl">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

          <div className="flex-1">
            <p className="text-white/80 text-lg">
              Welcome Back 👋
            </p>

            <h1 className="text-3xl md:text-5xl font-bold text-white mt-2">
              Smart Investing Starts Here
            </h1>

            <p className="text-white/80 text-lg leading-8 mt-5 max-w-2xl">
              Track your portfolio, monitor the live market,
              and make better investment decisions with
              real-time insights.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 min-w-[250px]">

            <p className="text-white/70">
              Portfolio Value
            </p>

            <h2 className="text-4xl font-bold text-white mt-3">
              ₹{summary.current.toFixed(2)}
            </h2>

            <p
              className={`mt-3 text-xl font-semibold ${
                summary.profit >= 0
                  ? "text-green-300"
                  : "text-red-300"
              }`}
            >
              {summary.profit >= 0 ? "+" : ""}
              ₹{summary.profit.toFixed(2)}
            </p>

          </div>

        </div>

      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <SummaryCard
          title="Portfolio Value"
          value={`₹${summary.current.toFixed(2)}`}
          icon={<Wallet size={22} />}
        />

        <SummaryCard
          title="Profit / Loss"
          value={`₹${summary.profit.toFixed(2)}`}
          valueColor={
            summary.profit >= 0
              ? "text-green-400"
              : "text-red-400"
          }
          icon={<TrendingUp size={22} />}
        />

        <SummaryCard
          title="Investment"
          value={`₹${summary.investment.toFixed(2)}`}
          icon={<IndianRupee size={22} />}
        />

        <SummaryCard
          title="Holdings"
          value={summary.holdings}
          icon={<Briefcase size={22} />}
        />

      </div>

      {/* Chart + Watchlist */}
      <div className="grid grid-cols-1 2xl:grid-cols-3 gap-8 mt-10">

        <div className="2xl:col-span-2">
          <StockChart />
        </div>

        <WatchlistPreview />

      </div>

      {/* Top Gainers & Top Losers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">

        <TopGainers />

        <TopLosers />

      </div>

      {/* Market Overview */}
      <div className="mt-10">
        <MarketOverview />
      </div>

      {/* News */}
      <div className="mt-10">
        <NewsSection />
      </div>

      {/* Live Market */}
      <div className="mt-10">
        <LiveMarket />
      </div>

      {/* Live Price */}
      <div className="mt-10">
        <LivePrice />
      </div>

    </DashboardLayout>
  );
}

export default Dashboard;