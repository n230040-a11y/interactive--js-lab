// Campus Canteen Ordering System
// Menu data
const foodItems = [
  { id: 1, name: "Veg Fried Rice", price: 60, emoji: "🍚" },
  { id: 2, name: "Masala Dosa", price: 45, emoji: "🥞" },
  { id: 3, name: "Veg Sandwich", price: 40, emoji: "🥪" },
  { id: 4, name: "Samosa", price: 20, emoji: "🥟" },
  { id: 5, name: "Tea", price: 15, emoji: "☕" },
  { id: 6, name: "Fresh Juice", price: 35, emoji: "🧃" }
];

let cart = [];

const menuElement = document.getElementById("menu");
const cartItemsElement = document.getElementById("cart-items");
const subtotalElement = document.getElementById("subtotal");
const gstElement = document.getElementById("gst");
const totalElement = document.getElementById("total");
const orderMessageElement = document.getElementById("order-message");

function formatRupees(amount) {
  return "₹" + amount.toFixed(2);
}

function displayMenu() {
  menuElement.innerHTML = "";
  foodItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "food-card";
    card.innerHTML = `
      <div class="food-emoji">${item.emoji}</div>
      <h3>${item.name}</h3>
      <p>Freshly prepared</p>
      <div class="food-bottom">
        <strong>${formatRupees(item.price)}</strong>
        <button type="button" data-id="${item.id}">Add to Cart</button>
      </div>
    `;
    menuElement.appendChild(card);
  });
}

// Click event: add selected food item to cart
menuElement.addEventListener("click", (event) => {
  if (event.target.tagName !== "BUTTON") return;
  const itemId = Number(event.target.dataset.id);
  addToCart(itemId);
});

function addToCart(itemId) {
  const item = foodItems.find((food) => food.id === itemId);
  const existingItem = cart.find((cartItem) => cartItem.id === itemId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  orderMessageElement.textContent = "";
  displayCart();
  console.log("Food item added:", item.name);
}

function changeQuantity(itemId, change) {
  const item = cart.find((cartItem) => cartItem.id === itemId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.id !== itemId);
  }
  displayCart();
}

function calculateBill() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = subtotal * 0.05;
  const total = subtotal + gst;
  return { subtotal, gst, total };
}

function displayCart() {
  if (cart.length === 0) {
    cartItemsElement.innerHTML = '<p class="empty">Your cart is empty.</p>';
  } else {
    cartItemsElement.innerHTML = "";
    cart.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-row";
      row.innerHTML = `
        <div>
          <strong>${item.name}</strong>
          <small>${formatRupees(item.price)} each</small>
        </div>
        <div class="quantity">
          <button type="button" aria-label="Decrease quantity" data-action="minus" data-id="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button type="button" aria-label="Increase quantity" data-action="plus" data-id="${item.id}">+</button>
        </div>
      `;
      cartItemsElement.appendChild(row);
    });
  }

  const bill = calculateBill();
  subtotalElement.textContent = formatRupees(bill.subtotal);
  gstElement.textContent = formatRupees(bill.gst);
  totalElement.textContent = formatRupees(bill.total);
  console.log("Bill calculated:", bill);
}

// Click event: update item quantity
cartItemsElement.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const itemId = Number(button.dataset.id);
  const change = button.dataset.action === "plus" ? 1 : -1;
  changeQuantity(itemId, change);
});

document.getElementById("clear-cart").addEventListener("click", () => {
  cart = [];
  displayCart();
  orderMessageElement.textContent = "";
});

document.getElementById("place-order").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Please add food items to your cart first.");
    return;
  }

  const bill = calculateBill();
  const confirmed = confirm(
    `Confirm your order?\nTotal amount including GST: ${formatRupees(bill.total)}`
  );

  if (confirmed) {
    alert("Your order has been placed successfully!");
    orderMessageElement.textContent = "Thank you! Your order is confirmed.";
    console.log("Order confirmed. Final bill:", bill);
    cart = [];
    displayCart();
  } else {
    orderMessageElement.textContent = "Order confirmation cancelled.";
  }
});

displayMenu();
displayCart();
