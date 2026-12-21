# VELON storefront

Open index.html in Chrome. No installation or local server is needed.
Keep the folders together when copying or extracting the demo.

## Where to edit

- index.html holds the header, page layout, filters, footer and shared dialog.
- css/styles.css contains the theme variables at the top and responsive layout rules at the bottom.
- shop.js starts the site and handles product cards, filters, navigation and WhatsApp links.
- js/catalog.js contains categories, products and topSellerIds.
- js/home.js contains the banner text, category tiles and both carousel timers.
- js/cart.js manages saved product IDs, totals, thumbnails and removal.
- js/panels.js contains the guest profile and sample policies.
- images/banners and images/products contain the displayed PNG files.
- images/originals contains the original photo sheets for reference.

## Add a product

1. Copy a product object inside the products array in js/catalog.js.
2. Give it an unused numeric ID and an existing category slug. Keep existing IDs unchanged.
3. Set name, price, mrp and deliveryDays. Prices are in rupees. Use plain numbers.
4. For ID 18, save the photo as images/products/styles18.png.
5. Optionally include 18 in topSellerIds or use it as a category coverId.

## Client preview

Prices, availability, policy wording and delivery times are illustrative.
The browser stores the guest profile and cart locally. WhatsApp opens a draft enquiry.
To change the contact number, update whatsAppUrl in shop.js and the footer link in index.html.
