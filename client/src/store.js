import { configureStore } from "@reduxjs/toolkit"
import productsReducer from "./slices/productsSlice.js"
import ordersReducer from "./slices/ordersSlice.js"
import cartReducer from "./slices/cartSlice.js"

export const store = configureStore({
  reducer: {
    products: productsReducer,
    orders: ordersReducer,
    cart: cartReducer,
  },
})
