// ==========================================================
// MAIN
// Page router: figures out which page we're on and calls the
// right combination of api-client / service / render functions.
// ==========================================================

import {
  productDetails,
  randerProducts,
  renderCartItems,
  renderCheckout,
  renderFilterCategoryProducts,
  renderPayment,
} from "./render.js";
import getProducts from "./api-client.js";
import { cartItem, initCategoryFilter } from "./service.js";

const path = window.location.pathname;

// ----------------------------------------------------------
// Shared header behaviour (nav bar, hamburger, cart badge,
// category filter) — runs on every page that has a header
// ----------------------------------------------------------
const initHeader = () => {
  const userIcon = document.getElementById("user-icon");
  userIcon?.addEventListener("click", () => {
    window.location.href = "login.html";
  });

  const hamburger = document.querySelector(".hemburger");
  hamburger?.addEventListener("click", () => {
    const nav = document.querySelector(".mobile-nav-links");
    nav.classList.toggle("active");

    setTimeout(() => {
      nav.classList.remove("active");
    }, 5000);
  });

  const cartLength = document.querySelector("#cart");
  if (cartLength) {
    cartLength.textContent = cartItem().length;
  }

  initCategoryFilter((filteredProducts, categoryName) => {
    renderFilterCategoryProducts(filteredProducts, categoryName);
  });
};

if (path.includes("index.html") || path.includes("product-detail.html")) {
  initHeader();
}

// ----------------------------------------------------------
// Home page
// ----------------------------------------------------------
if (path.includes("index.html") || path === "/" || path.endsWith("/")) {
  const slides = document.querySelectorAll(".slide");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");
  let current = 0;

  const showSlide = (index) => {
    slides.forEach((slide) => slide.classList.remove("active"));
    slides[index].classList.add("active");
  };

  nextBtn?.addEventListener("click", () => {
    current = (current + 1) % slides.length;
    showSlide(current);
  });

  prevBtn?.addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  });

  setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 8000);

  const init = async () => {
    const allProducts = await getProducts();
    randerProducts(allProducts);
  };
  init();
}

// ----------------------------------------------------------
// Product detail page
// ----------------------------------------------------------
if (path.includes("product-detail.html")) {
  const allProducts = await getProducts();
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = allProducts.find((p) => p.id === parseInt(productId));

  productDetails(product);
}

// ----------------------------------------------------------
// Checkout page
// ----------------------------------------------------------
if (path.includes("checkout.html")) {
  const allProducts = await getProducts();
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = allProducts.find((p) => p.id === parseInt(productId));

  renderCheckout(product);
}

// ----------------------------------------------------------
// Payment page
// ----------------------------------------------------------
if (path.includes("payment.html")) {
  const qrcodeContainer = document.getElementById("qrcode");
  // eslint-disable-next-line no-undef
  new QRCode(qrcodeContainer, {
    text: "upi://pay?pa=rohit@paytm&pn=Rohit&am=4999&cu=INR",
    width: 120,
    height: 120,
  });

  const allProducts = await getProducts();
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = allProducts.find((p) => p.id === parseInt(productId));

  renderPayment(product);
}

// ----------------------------------------------------------
// Login page
// ----------------------------------------------------------
if (path.includes("login.html")) {
  const continueBtn = document.querySelector(".continue-btn");
  const verifyOtpBtn = document.querySelector("#verifyOtpBtn");

  continueBtn.addEventListener("click", () => {
    const mobile = document.querySelector("input").value;

    if (mobile.length !== 10) {
      alert("Enter valid mobile number");
      return;
    }

    const otp = Math.floor(Math.random() * 9000 + 1000);
    alert(`Your OTP is ${otp}`);
    localStorage.setItem("otp", otp);

    document.querySelector(".login-card").style.display = "none";
    document.querySelector(".card").style.display = "block";
  });

  verifyOtpBtn.addEventListener("click", () => {
    const otpInputValues = document.querySelectorAll(".otp-box input");
    let enteredOtp = "";
    otpInputValues.forEach((input) => {
      enteredOtp += input.value;
    });

    const savedOtp = localStorage.getItem("otp");
    if (enteredOtp === savedOtp) {
      alert("OTP Verified Successfully");
      window.location.href = "index.html";
    } else {
      alert("Invalid OTP");
    }
  });
}

// ----------------------------------------------------------
// Cart page
// ----------------------------------------------------------
if (path.includes("cart.html")) {
  renderCartItems(cartItem());
}
