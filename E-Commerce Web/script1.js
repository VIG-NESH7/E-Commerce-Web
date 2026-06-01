const products = [
  {
    id: 1,
    name: "Laptop",
    price: 45000
  },
  {
    id: 2,
    name: "Smartphone",
    price: 18000
  },
  {
    id: 3,
    name: "Headphones",
    price: 1500
  },
  {
    id: 4,
    name: "Keyboard",
    price: 900
  }
];

let cart = [];
let orders = [];

const productList = document.getElementById("productList");
const cartList = document.getElementById("cartList");
const orderList = document.getElementById("orderList");
const totalAmount = document.getElementById("totalAmount");

function displayProducts() {
  productList.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    productList.appendChild(card);
  });
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  cart.push(product);
  displayCart();
}

function displayCart() {
  cartList.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₹${item.price}
      <button onclick="removeFromCart(${index})">Remove</button>
    `;

    cartList.appendChild(li);
  });

  totalAmount.textContent = total;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  displayCart();
}

function placeOrder() {
  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  const order = {
    id: Date.now(),
    items: [...cart],
    status: "Order Placed"
  };

  orders.push(order);
  cart = [];

  displayCart();
  displayOrders();

  alert("Order placed successfully!");
}

function displayOrders() {
  orderList.innerHTML = "";

  orders.forEach(order => {
    const li = document.createElement("li");

    const itemNames = order.items.map(item => item.name).join(", ");
    const total = order.items.reduce((sum, item) => sum + item.price, 0);

    li.innerHTML = `
      <strong>Order ID:</strong> ${order.id}<br>
      <strong>Items:</strong> ${itemNames}<br>
      <strong>Total:</strong> ₹${total}<br>
      <strong>Status:</strong> ${order.status}
    `;

    orderList.appendChild(li);
  });
}

displayProducts();