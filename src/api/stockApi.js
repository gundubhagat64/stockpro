import axios from "axios";

const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY;

const BASE_URL = "https://finnhub.io/api/v1";

export const getQuote = async (symbol) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/quote?symbol=${symbol}&token=${API_KEY}`
    );

    return data;
  } catch (error) {
    console.error("Error fetching quote:", error);
    return null;
  }
};