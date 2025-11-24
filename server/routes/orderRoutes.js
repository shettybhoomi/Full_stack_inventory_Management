import express from "express"
import Order from "../models/Order.js"
import Product from "../models/Product.js"

const router = express.Router()

// GET all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().populate("items.productId")
    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET single order
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("items.productId")
    if (!order) return res.status(404).json({ message: "Order not found" })
    res.json(order)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// POST create order (with inventory reduction)
router.post("/", async (req, res) => {
  const { items } = req.body

  // Validation
  if (!items || items.length === 0) {
    return res.status(400).json({ message: "Order must contain at least one item" })
  }

  try {
    // Check stock availability and calculate total
    let totalAmount = 0
    const orderItems = []

    for (const item of items) {
      const product = await Product.findById(item.productId)

      if (!product) {
        return res.status(404).json({ message: `Product ${item.productId} not found` })
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`,
        })
      }

      totalAmount += product.price * item.quantity
      orderItems.push({
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
      })
    }

    // Create order
    const order = new Order({
      items: orderItems,
      totalAmount,
      status: "pending",
    })

    const newOrder = await order.save()

    // Reduce stock for each product
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.productId, { $inc: { stock: -item.quantity } }, { new: true })
    }

    const populatedOrder = await Order.findById(newOrder._id).populate("items.productId")
    res.status(201).json(populatedOrder)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// PUT update order status
router.put("/:id", async (req, res) => {
  const { status } = req.body

  if (!["pending", "confirmed", "shipped", "delivered"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" })
  }

  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: "Order not found" })

    order.status = status
    const updatedOrder = await order.save()
    res.json(updatedOrder)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

export default router
