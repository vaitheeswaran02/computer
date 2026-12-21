// Each entry represents one item, so the same product can appear more than once.
const cartIds = JSON.parse(localStorage.getItem("velonCart") || "[]").filter(
  findProduct,
);

function saveCart() {
  localStorage.setItem("velonCart", JSON.stringify(cartIds));
  byId("count").textContent = cartIds.length;
}


function addToCart(productId) {
  cartIds.push(productId);
  saveCart();
  showCart();

}

function removeFromCart(index) {
  cartIds.splice(index, 1);
  saveCart();
  showCart();
}

function cartRow(product, index) {
  return `
  <div class="line">
    <img src="${productImage(product.id)}" alt="">
    <div>${product.name}<br><strong>${formatPrice(product.price)}</strong></div>
    <button aria-label="Remove ${product.name}" data-remove="${index}">
      <svg viewBox="0 0 24 24">
        <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>
      </svg>
    </button>
  </div>`;
}

function showCart() {
  if (!cartIds.length) {
    openPanel(
      "Your cart",
      `
    <p>Your cart is empty.</p>
    <button class="dark" data-category="all">Browse styles</button>`,
    );
    return;
  }
  const items = cartIds.map(findProduct);
  const total = items.reduce((sum, product) => sum + product.price, 0);
  const enquiry = items
    .map((product) => product.name + " " + formatPrice(product.price))
    .join(", ");
  openPanel(
    "Your cart",
    `
   ${items.map(cartRow).join("")}
   <p>Total ${formatPrice(total)}</p>
   <a class="dark" target="_blank" rel="noopener" href="${enquiryLink(enquiry)}">
     Enquire on WhatsApp ↗
   </a>`,
  );
}
