require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/products");

const products = [
  {
    name: "Apple iPhone 15",
    description: "128GB, Blue",
    category: "Mobiles",
    brand: "Apple",
    price: 79999,
    rating: 4.8,
    stock: 20,
    image: "https://m.media-amazon.com/images/I/61FMZ9rSZUL._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
    name: "Samsung Galaxy S24",
    description: "256GB, Black",
    category: "Mobiles",
    brand: "Samsung",
    price: 74999,
    rating: 4.7,
    stock: 18,
    image: "https://m.media-amazon.com/images/I/4143cMel2GL._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
    name: "Sony WH-1000XM5",
    description: "Wireless Noise Cancelling Headphones",
    category: "Electronics",
    brand: "Sony",
    price: 29999,
    rating: 4.9,
    stock: 25,
    image: "https://m.media-amazon.com/images/I/51KGPDttQhL._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
    name: "Dell Inspiron 15",
    description: "Intel Core i5, 16GB RAM, 512GB SSD",
    category: "Laptops",
    brand: "Dell",
    price: 65999,
    rating: 4.6,
    stock: 12,
    image: "https://m.media-amazon.com/images/I/71ZBa5+qu4L._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
    name: "HP Pavilion 14",
    description: "Intel Core i7, 16GB RAM, 1TB SSD",
    category: "Laptops",
    brand: "HP",
    price: 72999,
    rating: 4.5,
    stock: 10,
    image: "https://m.media-amazon.com/images/I/71IdAMTOjZL._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
    name: "Apple Watch Series 10",
    description: "GPS, 45mm",
    category: "Wearables",
    brand: "Apple",
    price: 42999,
    rating: 4.8,
    stock: 15,
    image: "https://m.media-amazon.com/images/I/8112oFw7WvL._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
    name: "boAt Airdopes 141",
    description: "Wireless Bluetooth Earbuds",
    category: "Electronics",
    brand: "boAt",
    price: 1499,
    rating: 4.3,
    stock: 50,
    image: "https://m.media-amazon.com/images/I/61ha05nY0kL._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
    name: "Nike Revolution 7",
    description: "Men's Running Shoes",
    category: "Footwear",
    brand: "Nike",
    price: 3999,
    rating: 4.4,
    stock: 40,
    image: "https://m.media-amazon.com/images/I/51We0y6ETSL._AC_UL480_FMwebp_QL65_.jpg"
  },
  {
    name: "Puma Sports T-Shirt",
    description: "Dry Fit, Blue",
    category: "Fashion",
    brand: "Puma",
    price: 999,
    rating: 4.2,
    stock: 60,
    image: "https://m.media-amazon.com/images/I/71AkCrFrDdL._AC_UL480_FMwebp_QL65_.jpg"
  },
  {
    name: "Wildcraft Backpack",
    description: "35L Laptop Backpack",
    category: "Accessories",
    brand: "Wildcraft",
    price: 1799,
    rating: 4.5,
    stock: 35,
    image: "https://m.media-amazon.com/images/I/61TldZrgsSL._AC_UY327_FMwebp_QL65_.jpg"
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    // Clear existing products
    await Product.deleteMany({});
    console.log("🗑️  Cleared existing products");

    // Insert new products
    const inserted = await Product.insertMany(products);
    console.log(`✅ Successfully imported ${inserted.length} products into the 'products' collection`);

    mongoose.connection.close();
    console.log("🔌 Connection closed");
  } catch (error) {
    console.error("❌ Error seeding products:", error.message);
    process.exit(1);
  }
}

seedProducts();
