// ==========================================================
// SERVICE LAYER
// All business logic + localStorage/data handling lives here.
// This file never touches the DOM directly.
// ==========================================================

import getProducts from "./api-client.js";

const CART_KEY = "cart";

// ---------------------------
// Cart helpers
// ---------------------------

const readCart = () => JSON.parse(localStorage.getItem(CART_KEY)) || [];
const writeCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));

// Returns everything currently in the cart
export const cartItem = () => readCart();

// Adds a product to the cart, or bumps its quantity if it's already there
export const addToCart = (product) => {
  const cart = readCart();
  const existingProduct = cart.find((item) => item.id === product.id);

  if (existingProduct) {
    existingProduct.quantity = (existingProduct.quantity || 1) + 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  writeCart(cart);
  return cart;
};

// Sets an exact quantity for an item already in the cart (min 1)
export const updateCartQuantity = (productId, quantity) => {
  const cart = readCart();
  const product = cart.find((item) => item.id === productId);

  if (product) {
    product.quantity = Math.max(1, quantity);
    writeCart(cart);
  }

  return cart;
};

// Removes a product from the cart and sends the user back to cart.html
export const removeCartItams = (product) => {
  const cart = readCart();
  const updatedCart = cart.filter((item) => item.id !== product.id);
  writeCart(updatedCart);
  window.location.href = "cart.html";
};

// Total price of everything currently in the cart
export const getCartTotal = () => {
  const cart = readCart();
  return cart.reduce(
    (total, item) => total + item.price * 80 * (item.quantity || 1),
    0,
  );
};

// ---------------------------
// Category filtering
// ---------------------------

// The category chips in the header are display names ("Mobiles", "TV & Electronics"...)
// DummyJSON uses its own category slugs, so we map one to the other.
const CATEGORY_MAP = {
  Mobiles: "smartphones",
  Laptops: "laptops",
  Headphones: "mens-watches",
  Camera: "sunglasses",
  "TV & Electronics": "tablets",
  Clothing: "tops",
  Beauty: "beauty",
  Grocery: "groceries",
  Sports: "sports-accessories",
  Books: "furniture",
  Toys: "motorcycle",
  "Home Decor": "home-decoration",
  Appliances: "kitchen-accessories",
  Fitness: "sports-accessories",
  Automotive: "vehicle",
  Gaming: "mobile-accessories",
};

// Fetches all products and filters them down to the given category name
export const findCategoryProducts = async (categoryName) => {
  const products = await getProducts();
  const slug = CATEGORY_MAP[categoryName];

  if (!slug) return [];

  return products.filter((product) => product.category === slug);
};

// Wires up clicks on the .category bar and hands the filtered
// results back to the caller via onFilter(products, categoryName)
export const initCategoryFilter = (onFilter) => {
  const categories = document.querySelector(".category");
  if (!categories) return;

  categories.addEventListener("click", async (e) => {
    const span = e.target.closest("span");
    if (!span) return;

    const categoryName = span.querySelector("p").textContent;
    const filteredProducts = await findCategoryProducts(categoryName);
    onFilter(filteredProducts, categoryName);
  });
};
