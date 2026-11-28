const cart = [];
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartFooter = document.getElementById("cartFooter");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");

function openCart() {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
}

function closeCart() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
}

function renderCart() {
  cartCount.textContent = cart.length;
  cartSubtotal.textContent = `$${cart.reduce((sum, item) => sum + item.price, 0)}`;
  const checkoutLink = document.getElementById("checkoutLink");

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your bag is empty.</p>';
    cartFooter.hidden = true;
    checkoutLink.href = "#";
    checkoutLink.removeAttribute("target");
    return;
  }

  cartItems.innerHTML = cart.map((item, index) =>
    `<div class="cart-row">
      <div><strong>${item.name}</strong><br><span>50 ml · Eau de parfum</span></div>
      <strong>$${item.price}</strong>
    </div>`
  ).join("");
  cartFooter.hidden = false;
  const items = cart.map((item) => `• ${item.name} — $${item.price}`).join("\n");
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const message = `مرحبًا Bondok، أريد طلب المنتجات التالية:\n\n${items}\n\nالإجمالي: $${subtotal}`;
  checkoutLink.href = `https://api.whatsapp.com/send?phone=201096836038&text=${encodeURIComponent(message)}`;
  checkoutLink.removeAttribute("target");
  checkoutLink.rel = "noopener";
}

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    cart.push({
      name: button.dataset.name,
      price: Number(button.dataset.price)
    });

    renderCart();
    openCart();
  });
});

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.querySelectorAll(".filter").forEach((filter) => {
  filter.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    filter.classList.add("active");
    const category = filter.dataset.filter;

    document.querySelectorAll(".product").forEach((product) => {
      product.classList.toggle("hidden", category !== "all" && product.dataset.category !== category);
    });
  });
});

const searchOverlay = document.getElementById("searchOverlay");
const searchInput = document.getElementById("searchInput");

document.getElementById("searchButton").addEventListener("click", () => {
  searchOverlay.classList.add("open");
  searchOverlay.setAttribute("aria-hidden", "false");
  setTimeout(() => searchInput.focus(), 100);
});

function closeSearch() {
  searchOverlay.classList.remove("open");
  searchOverlay.setAttribute("aria-hidden", "true");
}

document.getElementById("closeSearch").addEventListener("click", closeSearch);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    closeSearch();
    document.getElementById("collection").scrollIntoView();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
    closeSearch();
  }
});
