import { useEffect, useState } from "react";
import { getMarketNews } from "../api/newsApi";

function News() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const data = await getMarketNews();
      console.log("News:", data);
      setNews(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <h2 className="text-2xl font-bold">Loading Market News...</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-green-400 mb-8">
          📰 Market News
        </h1>

        {news.length === 0 ? (
          <div className="text-center mt-10">
            <h2 className="text-2xl text-red-400">No News Available</h2>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item, index) => (
              <div
                key={index}
                className="bg-slate-900 rounded-xl overflow-hidden shadow-lg"
              >
                <img
                  src={item.image || "https://placehold.co/600x300"}
                  alt={item.headline}
                  className="w-full h-52 object-cover"
                />

                <div className="p-5">
                  <p className="text-green-400 text-sm">{item.source}</p>

                  <h2 className="text-xl font-bold mt-2">
                    {item.headline}
                  </h2>

                  <p className="text-gray-300 text-sm mt-3">
                    {item.summary}
                  </p>

                  <p className="text-gray-400 text-xs mt-3">
                    {new Date(item.datetime * 1000).toLocaleString()}
                  </p>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-4 bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg"
                  >
                    Read More
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default News;