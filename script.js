// ===== Show Alert Function =====
function showAlert(message, type = "primary") {
  const alertContainer = document.getElementById("alertContainer");

  const alert = document.createElement("div");
  alert.className = `alert alert-${type}`;
  alert.setAttribute("role", "alert");
  alert.style.transition = "opacity 0.5s ease";
  alert.style.marginBottom = "10px";
  alert.textContent = message;

  alertContainer.appendChild(alert);

  // Automatically remove alert after 2 seconds
  setTimeout(() => {
    alert.style.opacity = "0";
    setTimeout(() => alert.remove(), 500);
  }, 2000);
}

// ===== Cart Logic =====
let cart = [];

// Add item to cart
function addToCart(name, price, image1) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += 1;
    showAlert("Product added to cart!");
  } else {
    cart.push({ name, price, image1, qty: 1 });
   showAlert("Product added to cart!");
  }

  showCart();
}

// Remove item
function removeFromCart(index) {
  cart.splice(index, 1);
  showCart();
  showAlert("Your item removed from cart 🛒");
}

// Update quantity
function updateQty(index, change) {
  cart[index].qty += change;
  if (cart[index].qty < 1) cart[index].qty = 1;
  showCart();
}

// Display cart
function showCart() {
  const container = document.getElementById("cartItemsContainer");
  const totalEl = document.getElementById("cartTotal");
  container.innerHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    const itemEl = document.createElement("div");
    itemEl.className = "cart-item";
    itemEl.innerHTML = `
      <img src="${item.image1}" alt="${item.name}">
      <div class="cart-item-info">
        <p>UNSTITCHED</p>
        <h4>${item.name}</h4>
        <p>PKR ${item.price.toLocaleString()}</p>
        <div class="quantity-controls">
          <button onclick="updateQty(${i}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${i}, 1)">+</button>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${i})">Remove</button>
      </div>
    `;
    container.appendChild(itemEl);
    total += item.price * item.qty;
  });

  totalEl.textContent = total.toLocaleString();
}

// ===== Navbar Scroll Effect =====
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ===== Product Display =====
const productsGrid = document.getElementById("productsGrid");
const colors = ["#f5e6d3", "#d4c5b9", "#e8dfd6", "#c9b8a8", "#f0e8df", "#ddd0c5"];
let allProducts = [];

// Directly load from product.js
allProducts = productsData;
displayProducts(allProducts);

// ===== Display Products Function =====
function displayProducts(products) {
  productsGrid.innerHTML = "";
  products.forEach((product, index) => {
    const { title, price, subcategory, image1, image2 } = product;

    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="image-container" style="background-color: ${colors[index % colors.length]}">
        <a href="#">
          <img src="${image1}" alt="${title} Front View" class="img-fluid front-img">
          <img src="${image2}" alt="${title} Back View" class="img-fluid back-img">
        </a>
        <div class="wishlist-icon"><i class="bi bi-heart"></i></div>
        <div class="plus-icon" onClick="addToCart('${title}', ${price}, '${image1}')">
          <i class="bi bi-plus"></i>
        </div>
      </div>
      <div class="product-info">
        <div class="product-title">${title}</div>
        <div class="product-price">PKR ${price.toLocaleString()}</div>
        <div class="product-category">${subcategory}</div>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

// ===== Category Filter =====
const tabs = document.querySelectorAll(".category-tabs li");
tabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const selectedCategory = tab.textContent.trim().toUpperCase();
    const filtered = ["FORMAL", "SUMMER", "VELVET", "WINTER"].includes(selectedCategory)
      ? allProducts.filter(p => p.subcategory.toUpperCase() === selectedCategory)
      : allProducts;

    displayProducts(filtered);
  });
});

// ===== Grid View Toggle =====
const viewIcons = document.querySelectorAll(".view-grid i");
const grid = document.getElementById("productsGrid");

viewIcons.forEach((icon, index) => {
  icon.addEventListener("click", () => {
    viewIcons.forEach((i) => i.classList.remove("active"));
    icon.classList.add("active");

    if (index === 0) grid.style.gridTemplateColumns = "repeat(2, 1fr)";
    else if (index === 1) grid.style.gridTemplateColumns = "repeat(3, 1fr)";
    else grid.style.gridTemplateColumns = "1fr";
  });
});
