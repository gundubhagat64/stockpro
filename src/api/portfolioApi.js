import { supabase } from "../supabase/supabaseClient";

// Get current logged-in user
const getUser = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) throw error;

  return user;
};

// Get Portfolio
export const getPortfolio = async () => {
  const user = await getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("portfolio")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
};

// Buy Stock
export const buyStock = async (stock, quantity) => {
  const user = await getUser();

  if (!user) {
    throw new Error("User not logged in");
  }

  console.log("User:", user.id);
  console.log("Stock:", stock);
  console.log("Quantity:", quantity);

  // Check existing stock
  const { data: existingStock, error: fetchError } = await supabase
    .from("portfolio")
    .select("*")
    .eq("user_id", user.id)
    .eq("symbol", stock.symbol)
    .maybeSingle();

  if (fetchError) {
    console.error(fetchError);
    throw fetchError;
  }

  if (existingStock) {
    const newQuantity = existingStock.quantity + quantity;

    const { data, error } = await supabase
      .from("portfolio")
      .update({
        quantity: newQuantity,
        current_price: stock.price,
        total_value: newQuantity * stock.price,
      })
      .eq("id", existingStock.id)
      .select();

    if (error) {
      console.error(error);
      throw error;
    }

    console.log("Updated:", data);
  } else {
    const { data, error } = await supabase
      .from("portfolio")
      .insert([
        {
          user_id: user.id,
          symbol: stock.symbol,
          company_name: stock.name,
          quantity: quantity,
          buy_price: stock.price,
          current_price: stock.price,
          total_value: quantity * stock.price,
        },
      ])
      .select();

    if (error) {
      console.error(error);
      throw error;
    }

    console.log("Inserted:", data);
  }
};

// Manual Add
export const addStock = async (stock) => {
  const user = await getUser();

  if (!user) throw new Error("User not logged in");

  const { data, error } = await supabase
    .from("portfolio")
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

// Delete Stock
export const deleteStock = async (id) => {
  const user = await getUser();

  if (!user) throw new Error("User not logged in");

  const { error } = await supabase
    .from("portfolio")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) throw error;
};