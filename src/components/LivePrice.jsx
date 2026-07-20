import { useEffect, useState } from "react";
import { getQuote } from "../api/stockApi";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

function LivePrice() {
  const [price, setPrice] = useState(null);

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const data = await getQuote("AAPL");
        setPrice(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPrice();

    const interval = setInterval(fetchPrice, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">
        📈 Live Apple Stock
      </h2>

      {price ? (
        <>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-5xl font-bold text-slate-800">
                ${price.c}
              </h1>
              <p className="text-gray-500 mt-1">
                Current Price
              </p>
            </div>

            <div
              className={`flex items-center gap-2 text-xl font-bold ${
                price.d >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {price.d >= 0 ? <FaArrowUp /> : <FaArrowDown />}
              {price.dp?.toFixed(2)}%
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">

            <div className="bg-slate-100 rounded-xl p-4 text-center">
              <p className="text-gray-500 text-sm">High</p>
              <h3 className="text-xl font-bold text-green-600">
                ${price.h}
              </h3>
            </div>

            <div className="bg-slate-100 rounded-xl p-4 text-center">
              <p className="text-gray-500 text-sm">Low</p>
              <h3 className="text-xl font-bold text-red-600">
                ${price.l}
              </h3>
            </div>

            <div className="bg-slate-100 rounded-xl p-4 text-center">
              <p className="text-gray-500 text-sm">
                Previous Close
              </p>
              <h3 className="text-xl font-bold">
                ${price.pc}
              </h3>
            </div>

          </div>
        </>
      ) : (
        <div className="text-center py-10">
          <p className="text-lg text-gray-500">
            Loading Live Stock...
          </p>
        </div>
      )}
    </div>
  );
}

export default LivePrice;