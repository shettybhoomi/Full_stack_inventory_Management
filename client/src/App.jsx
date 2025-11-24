"use client"

import { useEffect } from "react"
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
import { useDispatch } from "react-redux"
import { fetchProducts } from "./slices/productsSlice"
import { fetchOrders } from "./slices/ordersSlice"
import InventoryPage from "./pages/InventoryPage"
import OrderFormPage from "./pages/OrderFormPage"
import OrderListPage from "./pages/OrderListPage"

function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchOrders())
  }, [dispatch])

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">Inventory Manager</h1>
            <ul className="flex gap-6">
              <li>
                <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">
                  Inventory
                </Link>
              </li>
              <li>
                <Link to="/place-order" className="text-gray-700 hover:text-blue-600 font-medium">
                  Place Order
                </Link>
              </li>
              <li>
                <Link to="/orders" className="text-gray-700 hover:text-blue-600 font-medium">
                  Orders
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Routes */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<InventoryPage />} />
            <Route path="/place-order" element={<OrderFormPage />} />
            <Route path="/orders" element={<OrderListPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App
