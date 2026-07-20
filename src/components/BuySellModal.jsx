import { useState } from "react";

function BuySellModal({ stock, onClose, onBuy }) {
  const [quantity, setQuantity] = useState(1);

  if (!stock) return null;

  const total = quantity * stock.price;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-96 p-6">

        <h2 className="text-2xl font-bold mb-5">
          Buy Stock
        </h2>

        <div className="space-y-3">

          <div>
            <p className="text-gray-500">Stock</p>
            <h3 className="font-semibold text-lg">
              {stock.name} ({stock.symbol})
            </h3>
          </div>

          <div>
            <p className="text-gray-500">Current Price</p>
            <h3 className="font-semibold">
              ${stock.price.toFixed(2)}
            </h3>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Quantity
            </label>

            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) =>
                setQuantity(Number(e.target.value))
              }
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <p className="text-gray-500">
              Total Investment
            </p>

            <h3 className="text-xl font-bold text-green-600">
              ${total.toFixed(2)}
            </h3>
          </div>

        </div>

        <div className="flex gap-3 mt-6">

          <button
            onClick={onClose}
            className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-3 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={() => onBuy(quantity)}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg"
          >
            Buy
          </button>

        </div>

      </div>
    </div>
  );
}

export default BuySellModal;