"use client"

import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { createOrder, fetchOrders } from "../slices/ordersSlice"
import { fetchProducts } from "../slices/productsSlice"
import { addToCart, removeFromCart, updateQuantity, clearCart } from "../slices/cartSlice"

function OrderFormPage() {
  const dispatch = useDispatch()
  const products = useSelector((state) => state.products.items)
  const cartItems = useSelector((state) => state.cart.items)
  const { loading, error, successMessage } = useSelector((state) => state.orders)
  const [showMessage, setShowMessage] = useState(false)

  const handleAddToCart = (product) => {
    dispatch(
      addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: 1,
        stock: product.stock,
      }),
    )
  }

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateQuantity({ productId, quantity: newQuantity }))
    }
  }

  const handleRemoveFromCart = (productId) => {
    dispatch(removeFromCart(productId))
  }

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)
  }

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      alert("Please add items to your cart")
      return
    }

    const orderData = {
      items: cartItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
    }

    try {
      await dispatch(createOrder(orderData)).unwrap()
      dispatch(clearCart())
      setShowMessage(true)
      dispatch(fetchProducts()) // Refresh products to show updated stock
      dispatch(fetchOrders()) // Refresh orders list

      setTimeout(() => setShowMessage(false), 3000)
    } catch (err) {
      alert("Error placing order: " + err.message)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Products Section */}
      <div className="lg:col-span-2">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Available Products</h2>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">{error}</div>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product) => {
            const cartItem = cartItems.find((item) => item.productId === product._id)
            const isOutOfStock = product.stock === 0

            return (
              <div key={product._id} className="card">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-2">{product.category}</p>
                <p className="text-2xl font-bold text-blue-600 mb-4">${product.price}</p>

                <div className="flex justify-between items-center mb-4">
                  <span className={`text-sm font-medium ${isOutOfStock ? "text-red-600" : "text-green-600"}`}>
                    {product.stock} in stock
                  </span>
                </div>

                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={isOutOfStock || !!cartItem}
                  className={`w-full py-2 rounded-lg font-medium transition-colors ${
                    isOutOfStock || cartItem ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "btn btn-primary"
                  }`}
                >
                  {cartItem ? "Added to Cart" : isOutOfStock ? "Out of Stock" : "Add to Cart"}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Cart Section */}
      <div>
        <div className="card sticky top-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h3>

          {showMessage && successMessage && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              {successMessage}
            </div>
          )}

          <div className="space-y-4 max-h-96 overflow-y-auto mb-6">
            {cartItems.length === 0 ? (
              <p className="text-gray-500">No items in cart</p>
            ) : (
              cartItems.map((item) => (
                <div key={item.productId} className="bg-gray-100 p-4 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-gray-800">{item.name}</p>
                    <button
                      onClick={() => handleRemoveFromCart(item.productId)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="flex justify-between items-center mb-2">
                    <p className="text-gray-600 text-sm">${item.price}</p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                        className="bg-gray-300 hover:bg-gray-400 px-2 py-1 rounded"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => {
                          const val = Number.parseInt(e.target.value)
                          if (val > 0 && val <= item.stock) {
                            handleUpdateQuantity(item.productId, val)
                          }
                        }}
                        max={item.stock}
                        className="input w-12 h-9 text-center p-1"
                      />
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                        className="bg-gray-300 hover:bg-gray-400 px-2 py-1 rounded disabled:opacity-50"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <p className="text-right font-bold text-gray-800">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))
            )}
          </div>

          <div className="border-t pt-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-bold">${calculateTotal()}</span>
            </div>
            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total:</span>
              <span className="text-blue-600">${calculateTotal()}</span>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={loading || cartItems.length === 0}
            className={`w-full py-3 rounded-lg font-bold text-white transition-colors ${
              loading || cartItems.length === 0 ? "bg-gray-400 cursor-not-allowed" : "btn btn-primary"
            }`}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrderFormPage
