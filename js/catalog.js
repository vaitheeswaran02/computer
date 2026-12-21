// Keep product IDs stable. Saved carts and image filenames use these IDs.
const categories = [
  { name: "Veshti & Shirt", slug: "veshti-shirt", coverId: 0 },
  { name: "Kurtis", slug: "kurtis", coverId: 1 },
  { name: "Sarees", slug: "sarees", coverId: 2 },
  { name: "Men’s Kurtas", slug: "mens-kurtas", coverId: 9 },
  { name: "Lehengas", slug: "lehengas", coverId: 10 },
  { name: "Salwar Suits", slug: "salwar-suits", coverId: 11 },
];
const products = [
  {
    id: 0,
    name: "Ivory Veshti & Shirt",
    category: "veshti-shirt",
    price: 1899,
    mrp: 2499,
    deliveryDays: 4,
  },
  {
    id: 1,
    name: "Teal Embroidered Kurti",
    category: "kurtis",
    price: 1399,
    mrp: 1899,
    deliveryDays: 3,
  },
  {
    id: 2,
    name: "Ruby Silk Saree",
    category: "sarees",
    price: 4299,
    mrp: 5999,
    deliveryDays: 5,
  },
  
  {
    id: 3,
    name: "Navy Veshti & Shirt",
    category: "veshti-shirt",
    price: 1699,
    mrp: 2299,
    deliveryDays: 3,
  },
  
  {
    id: 4,
    name: "Rose Floral Kurti",
    category: "kurtis",
    price: 1199,
    mrp: 1699,
    deliveryDays: 4,
  },
  
  {
    id: 5,
    name: "Marigold Zari Saree",
    category: "sarees",
    price: 3299,
    mrp: 4499,
    deliveryDays: 4,
  },
  {
    id: 6,
    name: "Maroon Veshti & Shirt",
    category: "veshti-shirt",
    price: 2099,
    mrp: 2799,
    deliveryDays: 4,
  },
  {
    id: 7,
    name: "Saffron Cotton Kurti",
    category: "kurtis",
    price: 999,
    mrp: 1499,
    deliveryDays: 3,
  },
  {
    id: 8,
    name: "Emerald Silk Saree",
    category: "sarees",
    price: 3799,
    mrp: 4999,
    deliveryDays: 5,
  },
  {
    id: 9,
    name: "Sage Embroidered Kurta",
    category: "mens-kurtas",
    price: 2199,
    mrp: 2999,
    deliveryDays: 4,
  },
  {
    id: 10,
    name: "Peach Bridal Lehenga",
    category: "lehengas",
    price: 8499,
    mrp: 10999,
    deliveryDays: 6,
  },
  {
    id: 11,
    name: "Midnight Salwar Suit",
    category: "salwar-suits",
    price: 2299,
    mrp: 3199,
    deliveryDays: 4,
  },
  {
    id: 12,
    name: "Wine Zari Kurta",
    category: "mens-kurtas",
    price: 2599,
    mrp: 3499,
    deliveryDays: 4,
  },
  {
    id: 13,
    name: "Crimson Bridal Lehenga",
    category: "lehengas",
    price: 9999,
    mrp: 12999,
    deliveryDays: 6,
  },
  {
    id: 14,
    name: "Mint Salwar Suit",
    category: "salwar-suits",
    price: 1999,
    mrp: 2999,
    deliveryDays: 3,
  },
  {
    id: 15,
    name: "Ivory Wedding Kurta",
    category: "mens-kurtas",
    price: 2799,
    mrp: 3799,
    deliveryDays: 5,
  },
  {
    id: 16,
    name: "Lavender Lehenga",
    category: "lehengas",
    price: 6999,
    mrp: 9499,
    deliveryDays: 5,
  },
  {
    id: 17,
    name: "Rose Salwar Suit",
    category: "salwar-suits",
    price: 2499,
    mrp: 3299,
    deliveryDays: 4,
  },
];
const topSellerIds = [8, 3, 4, 13, 14, 15, 2, 7];
function findProduct(id) {
  return products.find((product) => product.id === id);
}
function productImage(id) {
  return "images/products/styles" + id + ".png";
}
