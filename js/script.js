// Greeting + Date
const greetingEl = document.getElementById("greeting");
const dateEl = document.getElementById("date");
const now = new Date();
const hours = now.getHours();
let greeting = "Good evening";
if (hours < 12) greeting = "Good morning";
else if (hours < 18) greeting = "Good afternoon";
greetingEl.textContent = greeting;
dateEl.textContent = now.toDateString();

// Shopping Cart
let cartCount = 0;
const cartEl = document.getElementById("cart-count");
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    cartCount++;
    cartEl.textContent = `🛒 Cart: ${cartCount}`;
  });
});

// Form Validation
const form = document.getElementById("contact-form");
form.addEventListener("submit", (e) => {
  const email = document.getElementById("email").value;
  if (!email.includes("@")) {
    alert("Please enter a valid email address.");
    e.preventDefault();
  }
});

// Theme Toggle: Grey ↔ Dark Grey (lighter black)
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    document.body.style.setProperty("--bg-color", "#333333"); // lighter black
    document.body.style.setProperty("--text-color", "#fff");
  } else {
    document.body.style.setProperty("--bg-color", "#808080"); // grey
    document.body.style.setProperty("--text-color", "#000");
  }
});