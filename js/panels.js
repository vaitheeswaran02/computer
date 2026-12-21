const modal = document.querySelector("dialog");
function openPanel(title, html) {
  document.getElementById("title").textContent = title;
  document.getElementById("body").innerHTML = html;
  if (!modal.open) modal.showModal();
}

function showAccount() {
  openPanel(
    "My account",
    `
  <p>Guest profile · Saved on this device</p>
  <form method="dialog" id="profileForm">
   <input id="guest" aria-label="Display name" placeholder="Your name" maxlength="40">
   <button class="dark">Save</button>
  </form>`,
  );
  const guest = document.getElementById("guest");
  guest.value = localStorage.getItem("velonName") || "";
  document.getElementById("profileForm").onsubmit = () =>
    localStorage.setItem("velonName", guest.value);
}

const policies = [
  [
    "Shipping & delivery",
    "Delivery days on the product cards are estimates. Share your postcode on WhatsApp to confirm timing and shipping charges before ordering.",
  ],
  [
    "Return policy",
    "Contact VELON on WhatsApp with your order reference and reason for returning the item. Keep tags and packaging intact while you wait for return instructions.",
  ],
  [
    "Refund policy",
    "Contact VELON with your order reference to check refund eligibility. The team will confirm the amount, method and expected timeline after reviewing your request.",
  ],
  [
    "Privacy policy",
    "This demo stores your display name and cart in your browser. Clear site data to delete them. Enquiry links open WhatsApp with product details in the link. You choose whether to send the message.",
  ],
  [
    "Terms of use",
    "This catalogue is a preview. Images, stock, prices and delivery times are illustrative. Adding an item to your cart does not place an order or collect a payment.",
  ],
  [
    "Size guide",
    "Measure around your chest, waist and hips with a soft tape. Send the measurements and product name on WhatsApp to check fit. For veshtis and sarees, ask about length and included pieces.",
  ],
];
function showPolicy(index) {
  const [title, copy] = policies[index];
  openPanel(
    title,
    `
  <p>${copy}</p>
  <p>Sample information for the VELON preview.</p>
  <a class="dark" href="${whatsAppUrl}">Contact VELON ↗</a>`,
  );
}
