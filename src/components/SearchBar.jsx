function SearchBar() {
  return (
    <div className="flex justify-center mt-10 px-4">
      <div className="flex flex-col sm:flex-row w-full max-w-2xl gap-3">
        <input
          type="text"
          placeholder="Search Stocks..."
          className="flex-1 px-5 py-4 rounded-lg sm:rounded-l-lg sm:rounded-r-none text-black outline-none"
        />

        <button className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-lg sm:rounded-l-none sm:rounded-r-lg font-semibold">
          Search
        </button>
      </div>
    </div>
  );
}

export default SearchBar;