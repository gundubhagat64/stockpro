import { useState } from "react";
import { FaSearch } from "react-icons/fa";

function StockSearch() {
  const [search, setSearch] = useState("");

  return (
    <div className="bg-white p-4 rounded-xl shadow-md mb-6">
      <div className="flex items-center border rounded-lg px-3 py-2">
        <FaSearch className="text-gray-500 mr-2" />
        <input
          type="text"
          placeholder="Search Stocks (AAPL, TSLA, TCS...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full outline-none"
        />
      </div>
    </div>
  );
}

export default StockSearch;