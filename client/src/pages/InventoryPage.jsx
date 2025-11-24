"use client"
import { useSelector, useDispatch } from "react-redux"
import { fetchProducts } from "../slices/productsSlice"

function InventoryPage() {
  const dispatch = useDispatch()
  const { items: products, loading, error } = useSelector((state) => state.products)

  const handleRefresh = () => {
    dispatch(fetchProducts())
  }

  if (loading) {
    return <div className="text-center py-10 text-gray-600">Loading products...</div>
  }

  if (error) {
    return <div className="text-center py-10 text-red-600">Error: {error}</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-800">Product Inventory</h2>
        <button onClick={handleRefresh} className="btn btn-secondary">
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => {
          const isLowStock = product.stock < 10

          return (
            <div key={product._id} className="card">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
                {isLowStock && (
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">Low Stock</span>
                )}
              </div>

              <p className="text-gray-600 mb-2">
                Category: <span className="font-medium">{product.category}</span>
              </p>
              <p className="text-gray-600 mb-4">
                Price: <span className="font-bold text-lg text-blue-600">${product.price}</span>
              </p>

              <div className="bg-gray-100 rounded-lg p-3">
                <p className="text-gray-600 text-sm">Stock Available</p>
                <p className={`text-2xl font-bold ${isLowStock ? "text-red-600" : "text-green-600"}`}>
                  {product.stock}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {products.length === 0 && (
        <div className="text-center py-12 bg-gray-100 rounded-lg">
          <p className="text-gray-600">No products available</p>
        </div>
      )}
    </div>
  )
}

export default InventoryPage
