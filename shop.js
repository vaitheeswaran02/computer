// Storefront entry point. Supporting scripts load first in index.html.
const whatsAppUrl = "https://wa.me/919791023326";
const byId = (id) => document.getElementById(id);
const formatPrice = (amount) => "₹" + amount.toLocaleString("en-IN");

function enquiryLink(details) {
  const message = `Hello VELON! I’m interested in ${details}. Could you confirm availability?`;
  return whatsAppUrl + "?text=" + encodeURIComponent(message);
}

function productCard(product) {
  const price = formatPrice(product.price);
  const link = enquiryLink(product.name + " at " + price);
  return `
  
  <article>
    <a target="_blank" rel="noopener" href="${link}">
      <img src="${productImage(product.id)}" alt="">
      <h4>${product.name}</h4>
      <strong>${price}</strong><del>${formatPrice(product.mrp)}</del>
      <p>Delivery in ${product.deliveryDays} days</p>
      WhatsApp ↗
    </a>
    <br>
    <button data-add="${product.id}">Add to cart</button>
  </article>`;
}

// Collection pages
function visitCategory(slug) {
  location.href = "index.html?category=" + slug;
}

function renderProducts() {
  const category = byId("category").value;
  const priceLimit = Number(byId("price").value);
  const results = products.filter((product) => {
    const matchesCategory = category === "all" || product.category === category;
    return matchesCategory && product.price < priceLimit;
  });
  const sort = byId("sort").selectedIndex;
  if (sort === 1) results.sort((a, b) => a.price - b.price);
  if (sort === 2) results.sort((a, b) => b.price - a.price);
  byId("items").innerHTML =
    results.map(productCard).join("") ||
    '<button data-category="all">No matches. Clear filters</button>';
}

function showCollection(collection) {
  byId("hero").remove();
  byId("home").remove();
  byId("shop").hidden = false;
  byId("heading").textContent = collection.name;
  document.title = collection.name + " | VELON";
  const selector = byId("category");
  for (const category of [allStyles, ...categories]) {
    selector.add(new Option(category.name, category.slug));
  }
  selector.value = collection.slug;
  selector.onchange = () => visitCategory(selector.value);
  byId("price").onchange = renderProducts;
  byId("sort").onchange = renderProducts;
  renderProducts();
}

// Shared controls, including buttons inside dynamically rendered cards.
function connectControls() {
  byId("accountButton").onclick = showAccount;
  byId("cartButton").onclick = showCart;
  byId("closePanel").onclick = () => modal.close();
  document.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const { category, section, policy, add, remove } = button.dataset;
    if (category) visitCategory(category);
    if (section) location.href = "index.html#" + section;
    if (policy !== undefined) showPolicy(Number(policy));
    if (add !== undefined) addToCart(Number(add));
    if (remove !== undefined) removeFromCart(Number(remove));
  });
}

const allStyles = { name: "All styles", slug: "all" };
const requestedSlug = new URLSearchParams(location.search).get("category");
const collection = [allStyles, ...categories].find(
  (category) => category.slug === requestedSlug,
);
connectControls();
saveCart();
if (collection) showCollection(collection);
else showHome();
