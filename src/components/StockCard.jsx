function StockCard({ company, symbol, price, change }) {
  const isPositive = change >= 0;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
      <h2 className="text-xl font-bold">{company}</h2>

      <p className="text-gray-500">{symbol}</p>

      <h3 className="text-3xl font-bold mt-4">
        ${price}
      </h3>

      <p
        className={`mt-3 font-semibold ${
          isPositive ? "text-green-500" : "text-red-500"
        }`}
      >
        {isPositive ? "▲" : "▼"} {change}%
      </p>
    </div>
  );
}

export default StockCard;