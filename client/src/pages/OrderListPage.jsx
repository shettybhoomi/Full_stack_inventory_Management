"use client"

import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { updateOrderStatus, fetchOrders } from "../slices/ordersSlice"

function OrderListPage() {
  const dispatch = useDispatch()
  const { items: orders, loading, error } = useSelector((state) => state.orders)
  const [selectedOrder, setSelectedOrder] = useState(null)

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await dispatch(updateOrderStatus({ orderId, status: newStatus })).unwrap()
    } catch (err) {
      alert("Error updating status: " + err.message)
    }
  }

  const handleRefresh = () => {
    dispatch(fetchOrders())
  }

  if (loading) {
    return <div className="text-center py-10 text-gray-600">Loading orders...</div>
  }

  if (error) {
    return <div className="text-center py-10 text-red-600">Error: {error}</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-800">Orders</h2>
        <button onClick={handleRefresh} className="btn btn-secondary">
          Refresh
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12 bg-gray-100 rounded-lg">
          <p className="text-gray-600">No orders placed yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Order #{order._id.slice(-8)}</h3>
                  <p className="text-gray-600 text-sm">
                    {new Date(order.createdAt).toLocaleDateString()} {new Date(order.createdAt).toLocaleTimeString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">${order.totalAmount.toFixed(2)}</p>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    className="mt-2 px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>
              </div>

              <button
                onClick={() => setSelectedOrder(selectedOrder === order._id ? null : order._id)}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium mb-4"
              >
                {selectedOrder === order._id ? "Hide Items" : "Show Items"}
              </button>

              {selectedOrder === order._id && (
                <div className="bg-gray-50 rounded-lg p-4 border-t">
                  <h4 className="font-bold text-gray-800 mb-3">Order Items:</h4>
                  <div className="space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2 border-b">
                        <div>
                          <p className="font-medium text-gray-800">{item.productId?.name || "Product"}</p>
                          <p className="text-gray-600 text-sm">
                            Qty: {item.quantity} x ${item.price}
                          </p>
                        </div>
                        <p className="font-bold text-gray-800">${(item.quantity * item.price).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default OrderListPage
