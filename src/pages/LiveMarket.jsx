import Navbar from "../components/Navbar";
import MarketOverview from "../components/MarketOverview";
import TopGainers from "../components/TopGainers";
import TopLosers from "../components/TopLosers";
import LivePrice from "../components/LivePrice";

function LiveMarket() {
  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-slate-100 py-10">
        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-4xl font-bold mb-8">
            📈 Live Market
          </h1>

          <MarketOverview />

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <TopGainers />
            <TopLosers />
          </div>

          <div className="mt-8">
            <LivePrice />
          </div>

        </div>
      </section>
    </>
  );
}

export default LiveMarket;