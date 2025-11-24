import express from "express"
import Product from "../models/Product.js"

const router = express.Router()

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find()
    res.json(products)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: "Product not found" })
    res.json(product)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// POST create product
router.post("/", async (req, res) => {
  const { name, price, stock, category } = req.body

  // Validation
  if (!name || !price || stock === undefined || !category) {
    return res.status(400).json({ message: "All fields are required" })
  }

  try {
    const product = new Product({
      name,
      price,
      stock,
      category,
    })
    const newProduct = await product.save()
    res.status(201).json(newProduct)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// PUT update product stock (for manual adjustments)
router.put("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: "Product not found" })

    if (req.body.stock !== undefined) product.stock = req.body.stock
    if (req.body.price !== undefined) product.price = req.body.price
    if (req.body.name !== undefined) product.name = req.body.name

    const updatedProduct = await product.save()
    res.json(updatedProduct)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

export default router
