import { useEffect, useState } from "react";
import { FaStar, FaTrash } from "react-icons/fa";
import {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
} from "../api/watchlistApi";

function Watchlist() {
  const [watchlist, setWatchlist] = useState([]);
  const [symbol, setSymbol] = useState("");
  const [company, setCompany] = useState("");

  const loadWatchlist = async () => {
    try {
      const data = await getWatchlist();
      setWatchlist(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadWatchlist();
  }, []);

  const handleAdd = async () => {
    if (!symbol.trim()) {
      alert("Enter Stock Symbol");
      return;
    }

    try {
      await addToWatchlist({
        symbol: symbol.toUpperCase(),
        company_name: company,
      });

      setSymbol("");
      setCompany("");
      loadWatchlist();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this stock from watchlist?")) return;

    await removeFromWatchlist(id);
    loadWatchlist();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-green-400 mb-8 flex items-center gap-3">
          <FaStar />
          My Watchlist
        </h1>

        {/* Add Stock */}
        <div className="bg-slate-900 rounded-xl p-6 mb-8 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4">Add Stock</h2>

          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Stock Symbol (AAPL)"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              className="bg-slate-800 p-3 rounded-lg outline-none border border-slate-700"
            />

            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="bg-slate-800 p-3 rounded-lg outline-none border border-slate-700"
            />

            <button
              onClick={handleAdd}
              className="bg-green-500 hover:bg-green-600 rounded-lg font-semibold"
            >
              Add
            </button>
          </div>
        </div>

        {/* Watchlist */}
        <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
          {watchlist.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              ⭐ No stocks in your watchlist.
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-slate-800">
                <tr>
                  <th className="p-4 text-left">Symbol</th>
                  <th className="p-4 text-left">Company</th>
                  <th className="p-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {watchlist.map((stock) => (
                  <tr
                    key={stock.id}
                    className="border-t border-slate-700 hover:bg-slate-800"
                  >
                    <td className="p-4 font-semibold text-green-400">
                      {stock.symbol}
                    </td>

                    <td className="p-4">
                      {stock.company_name || "-"}
                    </td>

                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleDelete(stock.id)}
                        className="bg-red-500 hover:bg-red-600 px-3 py-2 rounded-lg"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default Watchlist;