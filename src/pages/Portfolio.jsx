import { useEffect, useState } from "react";
import { getQuote } from "../api/stockApi";
import {
  getPortfolio,
  addStock,
  deleteStock,
} from "../api/portfolioApi";
import DashboardLayout from "../components/DashboardLayout";

function Portfolio() {
 const [portfolio, setPortfolio] = useState([]);

const [symbol, setSymbol] = useState("");
const [qty, setQty] = useState("");
const [buyPrice, setBuyPrice] = useState("");

useEffect(() => {
  loadPortfolio();

  const interval = setInterval(() => {
    loadPortfolio();
  }, 30000);

  return () => clearInterval(interval);
}, []);

const loadPortfolio = async () => {
  try {
    const data = await getPortfolio();

    const updatedPortfolio = await Promise.all(
      data.map(async (stock) => {
        const quote = await getQuote(stock.symbol);

        if (quote) {
          const currentPrice = quote.c;

          return {
            ...stock,
            current_price: currentPrice,
            profit: (
              (currentPrice - stock.buy_price) * stock.qty
            ).toFixed(2),
          };
        }

        return stock;
      })
    );

    setPortfolio(updatedPortfolio);
  } catch (error) {
    console.error("Error loading portfolio:", error);
  }
};

const handleAddStock = async () => {
  if (!symbol.trim() || !qty || !buyPrice) {
    alert("Please fill all fields.");
    return;
  }

  try {
    await addStock({
      symbol: symbol.toUpperCase(),
      company: symbol.toUpperCase(),
      qty: Number(qty),
      buy_price: Number(buyPrice),
      current_price: Number(buyPrice),
      profit: 0,
    });

    await loadPortfolio();

    setSymbol("");
    setQty("");
    setBuyPrice("");
  } catch (error) {
    console.error("Error adding stock:", error);
    alert("Failed to add stock.");
  }
};

const handleDelete = async (id) => {
  try {
    await deleteStock(id);
    await loadPortfolio();
  } catch (error) {
    console.error("Error deleting stock:", error);
    alert("Failed to delete stock.");
  }
};

const totalInvestment = portfolio.reduce(
  (sum, stock) => sum + stock.buy_price * stock.qty,
  0
);

const currentValue = portfolio.reduce(
  (sum, stock) => sum + stock.current_price * stock.qty,
  0
);

const totalProfit = currentValue - totalInvestment;
  return (
  <DashboardLayout>
    <div className="space-y-8">

      <h1 className="text-3xl font-bold">
        💼 My Portfolio
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <p className="text-gray-500">Total Investment</p>
          <h2 className="text-3xl font-bold mt-2">
            ${totalInvestment.toFixed(2)}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <p className="text-gray-500">Current Value</p>
          <h2 className="text-3xl font-bold mt-2">
            ${currentValue.toFixed(2)}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <p className="text-gray-500">Overall Profit</p>
          <h2
            className={`text-3xl font-bold mt-2 ${
              totalProfit >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            ${totalProfit.toFixed(2)}
          </h2>
        </div>

      </div>

      {/* Add Stock */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-xl font-bold mb-4">
          ➕ Add Stock
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          <input
            type="text"
            placeholder="Stock Symbol (AAPL)"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            className="border rounded-lg p-3"
          />

          <input
            type="number"
            placeholder="Quantity"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            className="border rounded-lg p-3"
          />

          <input
            type="number"
            placeholder="Buy Price"
            value={buyPrice}
            onChange={(e) => setBuyPrice(e.target.value)}
            className="border rounded-lg p-3"
          />

          <button
            onClick={handleAddStock}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3 font-semibold"
          >
            Add Stock
          </button>

        </div>

      </div>

      {/* Holdings */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-bold mb-6">
          Holdings
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="border-b">
                <th className="text-left py-3">Symbol</th>
                <th className="text-left py-3">Company</th>
                <th className="text-left py-3">Qty</th>
                <th className="text-left py-3">Buy Price</th>
                <th className="text-left py-3">Current</th>
                <th className="text-left py-3">Profit/Loss</th>
                <th className="text-left py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {portfolio.map((stock) => (
                <tr
                  key={stock.id}
                  className="border-b hover:bg-slate-50 transition"
                >
                  <td className="py-4 font-bold">
                    {stock.symbol}
                  </td>

                  <td>{stock.company}</td>

                  <td>{stock.qty}</td>

                  <td>${stock.buy_price}</td>

                  <td>${stock.current_price}</td>

                  <td
                    className={`font-bold ${
                      stock.profit >= 0
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    ${stock.profit}
                  </td>

                  <td>
                    <button
                      onClick={() => handleDelete(stock.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>

    </div>
  </DashboardLayout>
);
  
}

export default Portfolio;