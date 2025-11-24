// Optional: Run this to populate initial data
// node scripts/seedData.js

import mongoose from "mongoose"
import dotenv from "dotenv"
import Product from "../models/Product.js"

dotenv.config()

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/inventory_management")

    // Clear existing data
    await Product.deleteMany({})

    // Insert sample products
    const products = await Product.insertMany([
      {
        name: "Laptop",
        price: 999.99,
        stock: 15,
        category: "Electronics",
      },
      {
        name: "Mouse",
        price: 29.99,
        stock: 50,
        category: "Accessories",
      },
      {
        name: "Keyboard",
        price: 79.99,
        stock: 30,
        category: "Accessories",
      },
      {
        name: "Monitor",
        price: 299.99,
        stock: 8,
        category: "Electronics",
      },
      {
        name: "Desk Chair",
        price: 199.99,
        stock: 12,
        category: "Furniture",
      },
      {
        name: "USB Cable",
        price: 9.99,
        stock: 100,
        category: "Accessories",
      },
      {
        name: "Headphones",
        price: 149.99,
        stock: 25,
        category: "Audio",
      },
      {
        name: "Webcam",
        price: 59.99,
        stock: 18,
        category: "Electronics",
      },
    ])

    console.log(`✅ Successfully seeded ${products.length} products`)
    process.exit(0)
  } catch (error) {
    console.error("❌ Error seeding data:", error)
    process.exit(1)
  }
}

seedData()
