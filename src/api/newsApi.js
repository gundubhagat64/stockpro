import axios from "axios";

const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY;

export const getMarketNews = async () => {
  try {
    const response = await axios.get(
      `https://finnhub.io/api/v1/news?category=general&token=${API_KEY}`
    );

    console.log("News:", response.data);

    return response.data;
  } catch (error) {
    console.error("News API Error:", error.response?.data || error.message);
    return [];
  }
};