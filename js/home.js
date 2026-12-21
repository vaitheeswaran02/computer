const slides = [
  {
    label: "The festive edit",
    headline: "Rooted in",
    accent: "tradition.",
    action: "Shop collection",
    category: "all",
  },
   
  {
    label: "The kurti edit",
    headline: "Everyday",
    accent: "elegance.",
    action: "Shop kurtis",
    category: "kurtis",
  },
   
  {
    label: "The veshti edit",
    headline: "A timeless",
    accent: "classic.",
    action: "Shop veshti sets",
    category: "veshti-shirt",
  },
   
];
function renderBanner(slide, index) {
  return `
  <section style="background-image:url(images/banners/banners${index}.png)">
    <div>
      <small>${slide.label}</small>
      <h1>${slide.headline}<br><em>${slide.accent}</em></h1>
      <button class="cta" data-category="${slide.category}">${slide.action}　→</button>
    </div>
  </section>`;
}

function renderCategory(category) {
  return `
  <a class="tile" href="index.html?category=${category.slug}">
    <img src="${productImage(category.coverId)}" alt="">
    <span>${category.name}</span>
  </a>`;
}

function showSlide(index) {
  const track = byId("track");
  track.style.transform = `translateX(-${index * 100}%)`;
  Array.from(track.children).forEach((slide, i) => (slide.inert = i !== index));
}

function advanceTopSellers() {
  const rail = byId("rail");
  if (
    document.hidden ||
    modal.open ||
    rail.matches(":hover,:focus-within,:active") ||
    rail.children.length < 2
  )
    return;
  const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
  const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  rail.scrollTo({
    left: atEnd ? 0 : rail.scrollLeft + step,
    behavior: "smooth",
  });
}

function showHome() {
  byId("track").innerHTML = slides.map(renderBanner).join("");
  byId("cats").innerHTML = categories.map(renderCategory).join("");
  byId("rail").innerHTML = topSellerIds
    .map(findProduct)
    .map(productCard)
    .join("");
  let currentSlide = 0;
  showSlide(currentSlide);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 6500);
  
  setInterval(advanceTopSellers, 4200);
}
