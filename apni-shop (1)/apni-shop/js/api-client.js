// ==========================================================
// API CLIENT
// Talks to the DummyJSON API. Nothing else in the app should
// call fetch() directly — every other file goes through here.
// ==========================================================

let cachedProducts = null;

const getProducts = async () => {
  // Serve from cache after the first successful call so we don't
  // re-fetch 194 products every time the user changes page.
  if (cachedProducts) {
    return cachedProducts;
  }

  try {
    const response = await fetch("https://dummyjson.com/products?limit=194");

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    cachedProducts = data.products;
    return cachedProducts;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export default getProducts;
