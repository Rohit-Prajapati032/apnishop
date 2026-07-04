// ==========================================================
// RENDER LAYER
// Every function here builds DOM and drops it into the page.
// No fetch calls and no localStorage reads/writes happen here —
// that all lives in api-client.js / service.js.
// ==========================================================

import {
  addToCart,
  removeCartItams,
  updateCartQuantity,
  getCartTotal,
} from "./service.js";

// ----------------------------------------------------------
// Shared product card (used on the home page and by category
// filtering, so the markup only lives in one place)
// ----------------------------------------------------------
const createProductCard = (product) => {
  const productCard = document.createElement("div");
  productCard.classList.add("product-card");

  const productImageDiv = document.createElement("div");
  productImageDiv.classList.add("product-image");

  const productImage = document.createElement("img");
  productImage.src = product.thumbnail;
  productImage.alt = product.title;

  const saleBadge = document.createElement("span");
  saleBadge.classList.add("badge");
  saleBadge.textContent = "Sale";

  productImageDiv.append(productImage, saleBadge);
  productCard.appendChild(productImageDiv);

  const productInfo = document.createElement("div");
  productInfo.classList.add("product-content");

  const productTitle = document.createElement("h3");
  productTitle.classList.add("title");
  productTitle.textContent = product.title;

  const priceBox = document.createElement("div");
  priceBox.classList.add("price-box");

  const price = document.createElement("span");
  price.classList.add("price");
  price.textContent = `₹${Math.round(product.price * 80)}`;

  priceBox.appendChild(price);
  productInfo.append(productTitle, priceBox);
  productCard.appendChild(productInfo);

  productCard.addEventListener("click", () => {
    window.location.href = `product-detail.html?id=${product.id}`;
  });

  return productCard;
};

// ----------------------------------------------------------
// Home page — full product grid
// ----------------------------------------------------------
export const randerProducts = (products) => {
  const productContainer = document.querySelector(".product-container");
  productContainer.innerHTML = "";
  products.forEach((product) => {
    productContainer.appendChild(createProductCard(product));
  });
};

// ----------------------------------------------------------
// Home page — category chip filtering
// ----------------------------------------------------------
export const renderFilterCategoryProducts = (products, categoryName) => {
  const productContainer = document.querySelector(".product-container");
  productContainer.innerHTML = "";

  if (!products.length) {
    const emptyMsg = document.createElement("p");
    emptyMsg.classList.add("empty-message");
    emptyMsg.textContent = `No products found in "${categoryName}" right now.`;
    productContainer.appendChild(emptyMsg);
    return;
  }

  products.forEach((product) => {
    productContainer.appendChild(createProductCard(product));
  });
};

// ----------------------------------------------------------
// Product detail page
// ----------------------------------------------------------
export const productDetails = (product) => {
  const container = document.querySelector(".product-page");
  container.innerHTML = "";

  if (!product) {
    container.textContent = "Product not found.";
    return;
  }

  // Product Image
  const productImageDiv = document.createElement("div");
  productImageDiv.classList.add("product-gallery");
  const productImage = document.createElement("img");
  productImage.classList.add("main-image");
  productImage.src = product.thumbnail;
  productImage.alt = product.title;
  productImageDiv.appendChild(productImage);

  const productInfo = document.createElement("div");
  productInfo.classList.add("product-info");

  // Brand
  const productBrand = document.createElement("span");
  productBrand.classList.add("brand");
  productBrand.textContent = product.brand;

  // Title
  const productTitle = document.createElement("h1");
  productTitle.textContent = product.title;

  // Rating
  const ratingBox = document.createElement("div");
  ratingBox.classList.add("rating-box");
  ratingBox.innerHTML = `
  ★ ${product.rating}
  <span>|</span>
  ${product.stock} Ratings
`;

  // Price Box
  const priceBox = document.createElement("div");
  priceBox.classList.add("price-box");

  const price = document.createElement("h2");
  price.textContent = `₹${Math.round(product.price * 80)}`;

  const priceRow = document.createElement("div");
  priceRow.classList.add("price-row");

  const oldPrice = document.createElement("span");
  oldPrice.classList.add("old-price");
  oldPrice.textContent = `₹${Math.round(
    product.price / (1 - product.discountPercentage / 100),
  )}`;

  const discount = document.createElement("span");
  discount.classList.add("discount");
  discount.textContent = `${Math.round(product.discountPercentage)}% OFF`;

  priceRow.append(oldPrice, discount);

  const tax = document.createElement("p");
  tax.classList.add("tax");
  tax.textContent = "Inclusive of all taxes";

  priceBox.append(price, priceRow, tax);

  const divider = document.createElement("div");
  divider.classList.add("divider");

  // Size Section
  const sizeSection = document.createElement("div");
  sizeSection.classList.add("size-section");

  const titleRow = document.createElement("div");
  titleRow.classList.add("title-row");

  const sizeTitle = document.createElement("h3");
  sizeTitle.textContent = "Select Size";

  const sizeGuide = document.createElement("a");
  sizeGuide.href = "#";
  sizeGuide.textContent = "Size Guide";

  titleRow.append(sizeTitle, sizeGuide);

  const sizesDiv = document.createElement("div");
  sizesDiv.classList.add("sizes");

  const sizes = ["28", "30", "32", "34", "36"];
  sizes.forEach((size) => {
    const btn = document.createElement("button");
    btn.textContent = size;
    if (size === "32") btn.classList.add("active");
    btn.addEventListener("click", () => {
      sizesDiv
        .querySelectorAll("button")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
    sizesDiv.appendChild(btn);
  });

  sizeSection.append(titleRow, sizesDiv);

  // Buttons
  const btnGroup = document.createElement("div");
  btnGroup.classList.add("btn-group");

  const cartBtn = document.createElement("button");
  cartBtn.classList.add("cart-btn");
  cartBtn.textContent = "ADD TO BAG";
  cartBtn.addEventListener("click", () => {
    addToCart(product);
    alert("Product added to cart");
    window.location.href = "cart.html";
  });

  const buyNowBtn = document.createElement("button");
  buyNowBtn.classList.add("buy-now-btn");
  buyNowBtn.textContent = "Buy now";
  buyNowBtn.addEventListener("click", () => {
    window.location.href = `checkout.html?id=${product.id}`;
  });

  btnGroup.append(cartBtn, buyNowBtn);

  productInfo.append(
    productBrand,
    productTitle,
    ratingBox,
    priceBox,
    divider,
    sizeSection,
    btnGroup,
  );

  container.append(productImageDiv, productInfo);
};

// ----------------------------------------------------------
// Checkout page
// ----------------------------------------------------------
export const renderCheckout = (product) => {
  const container = document.querySelector(".checkout-page");
  container.innerHTML = "";

  if (!product) {
    container.textContent = "Product not found.";
    return;
  }

  // Checkout Left
  const checkoutLeft = document.createElement("div");
  checkoutLeft.classList.add("checkout-left");

  const addressHeading = document.createElement("h2");
  addressHeading.textContent = "Delivery Address";

  const addressCard = document.createElement("div");
  addressCard.classList.add("address-card");

  const addressTop = document.createElement("div");
  addressTop.classList.add("address-top");

  const radioBtn = document.createElement("input");
  radioBtn.type = "radio";
  radioBtn.name = "address";
  radioBtn.checked = true;

  const userName = document.createElement("h4");
  userName.textContent = "Rohit Kumar";

  addressTop.append(radioBtn, userName);

  const address1 = document.createElement("p");
  address1.textContent = "House No. 123, Sector 15";

  const address2 = document.createElement("p");
  address2.textContent = "Faridabad, Haryana - 121007";

  const mobile = document.createElement("p");
  mobile.textContent = "Mobile: +91 9876543210";

  const addressBtns = document.createElement("div");
  addressBtns.classList.add("address-btns");

  const editBtn = document.createElement("button");
  editBtn.classList.add("edit-address-btn");
  editBtn.textContent = "Edit Address";

  const removeBtn = document.createElement("button");
  removeBtn.classList.add("remove-address-btn");
  removeBtn.textContent = "Remove Address";

  addressBtns.append(editBtn, removeBtn);
  addressCard.append(addressTop, address1, address2, mobile, addressBtns);

  const addAddressBtn = document.createElement("button");
  addAddressBtn.classList.add("add-address-btn");
  addAddressBtn.textContent = "+ Add New Address";
  addAddressBtn.addEventListener("click", () => {
    alert("Add New Address");
  });

  const orderHeading = document.createElement("h2");
  orderHeading.textContent = "Order Summary";

  const cartItemRow = document.createElement("div");
  cartItemRow.classList.add("cart-item");

  const productImage = document.createElement("img");
  productImage.src = product.thumbnail;
  productImage.alt = product.title;

  const itemInfo = document.createElement("div");
  itemInfo.classList.add("item-info");

  const itemTitle = document.createElement("h4");
  itemTitle.textContent = product.title;

  const itemBrand = document.createElement("p");
  itemBrand.textContent = `Brand: ${product.brand}`;

  const itemQty = document.createElement("p");
  itemQty.textContent = `Qty: ${product.quantity || 1}`;

  itemInfo.append(itemTitle, itemBrand, itemQty);

  const itemPrice = document.createElement("div");
  itemPrice.classList.add("item-price");
  itemPrice.textContent = `₹${Math.round(product.price * 80)}`;

  cartItemRow.append(productImage, itemInfo, itemPrice);

  checkoutLeft.append(
    addressHeading,
    addressCard,
    addAddressBtn,
    orderHeading,
    cartItemRow,
  );

  // Checkout Right — price details
  const checkoutRight = document.createElement("div");
  checkoutRight.classList.add("checkout-right");

  const priceDetails = document.createElement("div");
  priceDetails.classList.add("price-details");

  const priceTitle = document.createElement("h3");
  priceTitle.textContent = "Price Details";

  const priceRow1 = document.createElement("div");
  priceRow1.classList.add("price-row");
  const itemsText = document.createElement("span");
  itemsText.textContent = "Price (1 Item)";
  const itemsPrice = document.createElement("span");
  itemsPrice.textContent = `₹${Math.round(product.price * 80)}`;
  priceRow1.append(itemsText, itemsPrice);

  const priceRow2 = document.createElement("div");
  priceRow2.classList.add("price-row");
  const discountText = document.createElement("span");
  discountText.textContent = "Discount";
  const discountPrice = document.createElement("span");
  discountPrice.classList.add("green");
  discountPrice.textContent = `${Math.round(product.discountPercentage)}% OFF`;
  priceRow2.append(discountText, discountPrice);

  const priceRow3 = document.createElement("div");
  priceRow3.classList.add("price-row");
  const deliveryText = document.createElement("span");
  deliveryText.textContent = "Delivery Charges";
  const deliveryPrice = document.createElement("span");
  deliveryPrice.classList.add("green");
  deliveryPrice.textContent = "FREE";
  priceRow3.append(deliveryText, deliveryPrice);

  const hr = document.createElement("hr");

  const totalRow = document.createElement("div");
  totalRow.classList.add("price-row", "total");
  const totalText = document.createElement("span");
  totalText.textContent = "Total Amount";
  const totalPrice = document.createElement("span");
  totalPrice.textContent = `₹${Math.round(product.price * 80)}`;
  totalRow.append(totalText, totalPrice);

  const placeOrderBtn = document.createElement("button");
  placeOrderBtn.classList.add("place-order-btn");
  placeOrderBtn.textContent = "PLACE ORDER";
  placeOrderBtn.addEventListener("click", () => {
    window.location.href = `payment.html?id=${product.id}`;
  });

  priceDetails.append(
    priceTitle,
    priceRow1,
    priceRow2,
    priceRow3,
    hr,
    totalRow,
    placeOrderBtn,
  );

  checkoutRight.appendChild(priceDetails);
  container.append(checkoutLeft, checkoutRight);
};

// ----------------------------------------------------------
// Payment page
// ----------------------------------------------------------
export const renderPayment = (product) => {
  const paymentInfo = document.querySelector(".payment-info");
  paymentInfo.innerHTML = "";

  if (!product) {
    paymentInfo.textContent = "Product not found.";
    return;
  }

  const row1 = document.createElement("div");
  row1.classList.add("row");
  const mrpText = document.createElement("span");
  mrpText.textContent = "Total MRP";
  const mrpPrice = document.createElement("span");
  mrpPrice.textContent = `₹${Math.round(product.price * 80)}`;
  row1.append(mrpText, mrpPrice);

  const row2 = document.createElement("div");
  row2.classList.add("row");
  const discountText = document.createElement("span");
  discountText.textContent = "Discount";
  const discountPrice = document.createElement("span");
  discountPrice.textContent = "-₹0";
  row2.append(discountText, discountPrice);

  const row3 = document.createElement("div");
  row3.classList.add("row");
  const feeText = document.createElement("span");
  feeText.textContent = "Platform Fee";
  const feePrice = document.createElement("span");
  feePrice.textContent = "₹20";
  row3.append(feeText, feePrice);

  const row4 = document.createElement("div");
  row4.classList.add("row");
  const deliveryText = document.createElement("span");
  deliveryText.textContent = "Delivery Charges";
  const deliveryPrice = document.createElement("span");
  deliveryPrice.textContent = "FREE";
  row4.append(deliveryText, deliveryPrice);

  const totalRow = document.createElement("div");
  totalRow.classList.add("row", "total");
  const totalText = document.createElement("span");
  totalText.textContent = "Total Amount";
  const totalPrice = document.createElement("span");
  totalPrice.textContent = `₹${Math.round(product.price * 80 + 20)}`;
  totalRow.append(totalText, totalPrice);

  const placeOrderBtn = document.createElement("button");
  placeOrderBtn.classList.add("place-order");
  placeOrderBtn.textContent = `₹${Math.round(product.price * 80 + 20)} PAY`;
  placeOrderBtn.addEventListener("click", () => {
    alert("Payment Successful");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
  });

  paymentInfo.append(row1, row2, row3, row4, totalRow, placeOrderBtn);
};

// ----------------------------------------------------------
// Cart page
// ----------------------------------------------------------
export const renderCartItems = (products) => {
  const cartContainer = document.querySelector(".cart-container");
  cartContainer.innerHTML = "";

  if (!products.length) {
    const emptyMsg = document.createElement("p");
    emptyMsg.classList.add("empty-message");
    emptyMsg.textContent = "Your cart is empty.";
    cartContainer.appendChild(emptyMsg);
    return;
  }

  // Buy All Button
  const buyAllBtn = document.createElement("button");
  buyAllBtn.classList.add("buy-all-btn");
  buyAllBtn.textContent = "Buy All Products";
  buyAllBtn.addEventListener("click", () => {
    // Simplified flow: sends the first cart item into checkout
    window.location.href = `checkout.html?id=${products[0].id}`;
  });
  cartContainer.appendChild(buyAllBtn);

  // Running total, shown at the bottom of the cart
  const totalBar = document.createElement("div");
  totalBar.classList.add("cart-total");

  const updateTotalDisplay = () => {
    totalBar.textContent = `Total: ₹${Math.round(getCartTotal())}`;
  };

  products.forEach((product) => {
    const cartItemEl = document.createElement("div");
    cartItemEl.classList.add("cart-item");

    const img = document.createElement("img");
    img.src = product.thumbnail;
    img.alt = product.title;

    const details = document.createElement("div");
    details.classList.add("item-details");

    const title = document.createElement("h3");
    title.textContent = product.title;

    const brand = document.createElement("p");
    brand.textContent = `Brand: ${product.brand}`;

    const category = document.createElement("p");
    category.textContent = `Category: ${product.category}`;

    const price = document.createElement("p");
    price.textContent = `₹${Math.round(product.price * 80)}`;

    const stock = document.createElement("p");
    stock.textContent = `Stock: ${product.stock}`;

    const rating = document.createElement("p");
    rating.textContent = `⭐ ${product.rating}`;

    const availability = document.createElement("p");
    availability.textContent = product.availabilityStatus;

    // Quantity controls
    const quantityBox = document.createElement("div");
    quantityBox.classList.add("quantity");

    const minusBtn = document.createElement("button");
    minusBtn.textContent = "-";

    const qty = document.createElement("span");
    let quantity = product.quantity || 1;
    qty.textContent = quantity;

    const plusBtn = document.createElement("button");
    plusBtn.textContent = "+";

    quantityBox.append(minusBtn, qty, plusBtn);

    plusBtn.addEventListener("click", () => {
      quantity++;
      qty.textContent = quantity;
      updateCartQuantity(product.id, quantity);
      updateTotalDisplay();
    });

    minusBtn.addEventListener("click", () => {
      if (quantity > 1) {
        quantity--;
        qty.textContent = quantity;
        updateCartQuantity(product.id, quantity);
        updateTotalDisplay();
      }
    });

    // Action buttons
    const actionBtns = document.createElement("div");
    actionBtns.classList.add("action-btns");

    const buyBtn = document.createElement("button");
    buyBtn.classList.add("buy-btn");
    buyBtn.textContent = "Buy Now";
    buyBtn.addEventListener("click", () => {
      window.location.href = `checkout.html?id=${product.id}`;
    });

    const removeBtn = document.createElement("button");
    removeBtn.classList.add("remove-btn");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
      removeCartItams(product);
    });

    actionBtns.append(buyBtn, removeBtn);

    details.append(
      title,
      brand,
      category,
      price,
      stock,
      rating,
      availability,
      quantityBox,
      actionBtns,
    );

    cartItemEl.append(img, details);
    cartContainer.appendChild(cartItemEl);
  });

  updateTotalDisplay();
  cartContainer.appendChild(totalBar);
};
