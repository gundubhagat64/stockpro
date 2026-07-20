import { supabase } from "../supabase/supabaseClient";

// Get current logged-in user
const getUser = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
};

// Get Watchlist
export const getWatchlist = async () => {
  const user = await getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("watchlist")
    .select("*")
    .eq("user_id", user.id)
    .order("id", { ascending: true });

  if (error) throw error;

  return data;
};

// Add Stock to Watchlist
export const addToWatchlist = async (stock) => {
  const user = await getUser();

  if (!user) throw new Error("User not logged in");

  const { data, error } = await supabase
    .from("watchlist")
    .insert([
      {
        ...stock,
        user_id: user.id,
      },
    ])
    .select();

  if (error) throw error;

  return data;
};

// Remove Stock from Watchlist
export const removeFromWatchlist = async (id) => {
  const user = await getUser();

  if (!user) throw new Error("User not logged in");

  const { error } = await supabase
    .from("watchlist")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) throw error;
};